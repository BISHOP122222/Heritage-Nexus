export type RelationshipType =
    | 'FATHER' | 'MOTHER'
    | 'SON' | 'DAUGHTER'
    | 'BROTHER' | 'SISTER'
    | 'HALF_BROTHER' | 'HALF_SISTER'
    | 'STEP_MOTHER' | 'STEP_FATHER';

export const calculateRelationship = (personA: any, personB: any): RelationshipType | string => {
    if (personB.id === personA.fatherId) return 'FATHER';
    if (personB.id === personA.motherId) return 'MOTHER';

    const sharedFather = personA.fatherId && personA.fatherId === personB.fatherId;
    const sharedMother = personA.motherId && personA.motherId === personB.motherId;

    if (sharedFather && sharedMother) {
        return personB.gender === 'MALE' ? 'BROTHER' : 'SISTER';
    }

    if (sharedFather || sharedMother) {
        return personB.gender === 'MALE' ? 'HALF_BROTHER' : 'HALF_SISTER';
    }

    return 'RELATIVE';
};
