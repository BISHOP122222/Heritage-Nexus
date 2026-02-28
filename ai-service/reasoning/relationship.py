"""
Relationship graph reasoning engine.
Traverses the family tree to compute and explain relationships between people.
"""
from sqlalchemy.orm import Session
from models import Relative, Partnership
from datetime import date
from collections import deque
from functools import lru_cache

# A global cache instance to hold the latest built graph
_graph_cache = None

def build_graph(db: Session, force_refresh: bool = False) -> dict:
    """Build an in-memory directed graph of all relatives. Caches the result."""
    global _graph_cache
    if _graph_cache is not None and not force_refresh:
        return _graph_cache

    relatives = db.query(Relative).all()
    partnerships = db.query(Partnership).all()

    graph = {}
    for r in relatives:
        graph[r.id] = {
            "id": r.id,
            "name": f"{r.firstName} {r.lastName}".strip(),
            "firstName": r.firstName,
            "gender": (r.gender or "MALE").upper(),
            "fatherId": r.fatherId,
            "motherId": r.motherId,
            "dob": r.dateOfBirth,
            "isAlive": r.isAlive,
            "partnerIds": []
        }

    for p in partnerships:
        if p.personAId in graph:
            graph[p.personAId]["partnerIds"].append(p.personBId)
        if p.personBId in graph:
            graph[p.personBId]["partnerIds"].append(p.personAId)

    _graph_cache = graph
    return graph


def get_children(graph: dict, person_id: str) -> list[dict]:
    """Get all children of a person."""
    return [
        p for p in graph.values()
        if p["fatherId"] == person_id or p["motherId"] == person_id
    ]


def get_siblings(graph: dict, person_id: str) -> list[dict]:
    """Get all siblings (same father or same mother)."""
    person = graph.get(person_id)
    if not person:
        return []
    siblings = []
    for p in graph.values():
        if p["id"] == person_id:
            continue
        if (person["fatherId"] and p["fatherId"] == person["fatherId"]) or \
           (person["motherId"] and p["motherId"] == person["motherId"]):
            siblings.append(p)
    return siblings


def calc_age(dob) -> int | None:
    if not dob:
        return None
    today = date.today()
    return today.year - dob.year - ((today.month, today.day) < (dob.month, dob.day))


def find_relationship_path(graph: dict, from_id: str, to_id: str) -> str:
    """
    Compute the relationship between two people using BFS.
    Returns a human-readable string like "grandfather", "aunt", etc.
    """
    if from_id == to_id:
        return "yourself"

    # BFS from from_id, track how we got here
    # Each state: (current_id, path_list)
    visited = set()
    queue = deque([(from_id, [])])

    while queue:
        curr_id, path = queue.popleft()
        if curr_id in visited:
            continue
        visited.add(curr_id)

        curr = graph.get(curr_id)
        if not curr:
            continue

        # Try going up (to parents)
        for parent_id, role in [(curr.get("fatherId"), "father"), (curr.get("motherId"), "mother")]:
            if parent_id and parent_id not in visited:
                new_path = path + [("up", role)]
                if parent_id == to_id:
                    return _explain_path(new_path, graph.get(to_id, {}))
                queue.append((parent_id, new_path))

        # Try going down (to children)
        for child in get_children(graph, curr_id):
            if child["id"] not in visited:
                new_path = path + [("down", "child")]
                if child["id"] == to_id:
                    return _explain_path(new_path, graph.get(to_id, {}))
                queue.append((child["id"], new_path))

        # Try going sideways (to partners)
        for pid in curr.get("partnerIds", []):
            if pid not in visited:
                new_path = path + [("side", "partner")]
                if pid == to_id:
                    return _explain_path(new_path, graph.get(to_id, {}))
                queue.append((pid, new_path))

    return "a distant relative"


def _explain_path(path: list, target: dict) -> str:
    """Turn a traversal path into a human-readable relationship string."""
    target_name = target.get("name", "that person")
    gender = target.get("gender", "MALE")
    is_male = gender == "MALE"

    if not path:
        return "yourself"

    ups = sum(1 for d, _ in path if d == "up")
    downs = sum(1 for d, _ in path if d == "down")
    sides = sum(1 for d, _ in path if d == "side")

    # Partner
    if sides == 1 and ups == 0 and downs == 0:
        return "spouse/partner"

    # Direct parent
    if ups == 1 and downs == 0 and sides == 0:
        first_role = path[0][1]
        if first_role == "father":
            return "your father"
        return "your mother"

    # Direct child
    if downs == 1 and ups == 0 and sides == 0:
        return "your son" if is_male else "your daughter"

    # Grandparent
    if ups == 2 and downs == 0:
        side = "paternal" if path[0][1] == "father" else "maternal"
        return f"your {side} grandfather" if is_male else f"your {side} grandmother"

    # Great-grandparent
    if ups == 3 and downs == 0:
        return "your great-grandfather" if is_male else "your great-grandmother"

    # Sibling
    if ups == 1 and downs == 1 and sides == 0:
        return "your brother" if is_male else "your sister"

    # Uncle/Aunt
    if ups == 2 and downs == 1:
        return "your uncle" if is_male else "your aunt"

    # Nephew/Niece
    if ups == 1 and downs == 2:
        return "your nephew" if is_male else "your niece"

    # First cousin
    if ups == 2 and downs == 2:
        return "your first cousin"

    # Second cousin
    if ups == 3 and downs == 3:
        return "your second cousin"

    return f"a relative ({ups} generations up, {downs} down)"


def get_relationship_summary(db: Session, person_a_id: str, person_b_id: str) -> str:
    """High-level function: get relationship between two people in the system."""
    graph = build_graph(db)
    a = graph.get(person_a_id)
    b = graph.get(person_b_id)
    if not a or not b:
        return "One or both people could not be found in the system."
    
    rel = find_relationship_path(graph, person_a_id, person_b_id)
    return f"{b['name']} is {rel}."


def get_family_summary(db: Session, person_id: str) -> dict:
    """Return a structured summary of a person's immediate family."""
    graph = build_graph(db)
    person = graph.get(person_id)
    if not person:
        return {}

    father = graph.get(person["fatherId"]) if person["fatherId"] else None
    mother = graph.get(person["motherId"]) if person["motherId"] else None
    children = get_children(graph, person_id)
    siblings = get_siblings(graph, person_id)
    partners = [graph.get(pid) for pid in person.get("partnerIds", []) if graph.get(pid)]

    return {
        "person": person["name"],
        "age": calc_age(person.get("dob")),
        "father": father["name"] if father else None,
        "mother": mother["name"] if mother else None,
        "siblings": [s["name"] for s in siblings],
        "children": [c["name"] for c in children],
        "partners": [p["name"] for p in partners if p],
    }
