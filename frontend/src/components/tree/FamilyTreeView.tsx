import { useEffect, useRef, useState } from 'react';
import FamilyTree from '@balkangraph/familytree.js';
import { transformToFamilyTreeNodes } from '@/utils/familyTreeAdapter';
import { Relative } from '@/contexts/HeritageContext';
import '@/styles/familyTree.css';

interface FamilyTreeViewProps {
    rootPerson: Relative[];
    onNodeEdit?: (nodeId: string) => void;
    onAddRelative?: (nodeId: string, relationType: string) => void;
    onNodeClick?: (nodeId: string) => void;
}

const FamilyTreeView = ({
    rootPerson,
    onNodeEdit,
    onAddRelative,
    onNodeClick
}: FamilyTreeViewProps) => {
    const treeContainer = useRef<HTMLDivElement>(null);
    const familyTreeInstance = useRef<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        console.log('[FamilyTreeView] Root Person Data:', rootPerson);
        if (!treeContainer.current) return;

        // Transform data
        const nodes = transformToFamilyTreeNodes(rootPerson);
        console.log('[FamilyTreeView] Transformed Nodes:', nodes);

        if (!nodes || nodes.length === 0) {
            console.warn('[FamilyTreeView] No nodes generated from root person data');
            setIsLoading(false);
            return;
        }

        if (!familyTreeInstance.current) {
            try {
                // Initialize templates only once
                if (!FamilyTree.templates.custom) {
                    FamilyTree.templates.custom = Object.assign({}, FamilyTree.templates.base);
                    FamilyTree.templates.custom.size = [250, 120];
                    FamilyTree.templates.custom.node =
                        '<rect x="0" y="0" height="{h}" width="{w}" fill="#ffffff" stroke="#d6d3d1" stroke-width="2" rx="12" ry="12"></rect>' +
                        '<circle cx="50" cy="60" r="35" fill="#f5f5f4" stroke="#e7e5e4" stroke-width="1"></circle>' +
                        '<path d="M50 45 C55 45 59 49 59 54 C59 59 55 63 50 63 C45 63 41 59 41 54 C41 49 45 45 50 45 M35 75 C35 68 40 65 50 65 C60 65 65 68 65 75" fill="none" stroke="#a8a29e" stroke-width="1.5" stroke-linecap="round"></path>';

                    FamilyTree.templates.custom.img_0 =
                        '<defs>' +
                        '<clipPath id="ft_mask_{id}"><circle cx="50" cy="60" r="35"></circle></clipPath>' +
                        '</defs>' +
                        '<circle cx="50" cy="60" r="35" fill="#f5f5f4"></circle>' + // Placeholder/Fallback background
                        '<image preserveAspectRatio="xMidYMid slice" clip-path="url(#ft_mask_{id})" href="{val}" x="15" y="25" width="70" height="70"></image>';

                    FamilyTree.templates.custom.field_0 =
                        '<text data-width="140" data-text-overflow="ellipsis" style="font-size: 16px; font-weight: 700;" fill="#1c1917" x="100" y="55">{val}</text>';
                    FamilyTree.templates.custom.field_1 =
                        '<text data-width="140" style="font-size: 12px; font-weight: 500;" fill="#78716c" x="100" y="75">{val}</text>';
                    FamilyTree.templates.custom.field_2 =
                        '<text data-width="140" style="font-size: 11px;" fill="#a8a29e" x="100" y="93">{val}</text>';

                    FamilyTree.templates.male_template = Object.assign({}, FamilyTree.templates.custom);
                    FamilyTree.templates.male_template.node =
                        '<rect x="0" y="0" height="{h}" width="{w}" fill="#ffffff" stroke="#3b82f6" stroke-width="3" rx="12" ry="12"></rect>' +
                        '<circle cx="50" cy="60" r="35" fill="#eff6ff" stroke="#dbeafe" stroke-width="1"></circle>';

                    FamilyTree.templates.female_template = Object.assign({}, FamilyTree.templates.custom);
                    FamilyTree.templates.female_template.node =
                        '<rect x="0" y="0" height="{h}" width="{w}" fill="#ffffff" stroke="#f43f5e" stroke-width="3" rx="12" ry="12"></rect>' +
                        '<circle cx="50" cy="60" r="35" fill="#fff1f2" stroke="#ffe4e6" stroke-width="1"></circle>';

                    FamilyTree.templates.deceased_template = Object.assign({}, FamilyTree.templates.custom);
                    FamilyTree.templates.deceased_template.node =
                        '<rect x="0" y="0" height="{h}" width="{w}" fill="#fafaf9" stroke="#78716c" stroke-width="2" rx="12" ry="12" stroke-dasharray="6,4"></rect>' +
                        '<circle cx="50" cy="60" r="35" fill="#f5f5f4" stroke="#e7e5e4" stroke-width="1"></circle>';

                    FamilyTree.templates.other_template = Object.assign({}, FamilyTree.templates.custom);
                    FamilyTree.templates.other_template.node =
                        '<rect x="0" y="0" height="{h}" width="{w}" fill="#ffffff" stroke="#a855f7" stroke-width="3" rx="12" ry="12"></rect>' +
                        '<circle cx="50" cy="60" r="35" fill="#f5f3ff" stroke="#ddd6fe" stroke-width="1"></circle>';
                }

                // Initialize FamilyTree — suppress ALL default BalkansGraph UIs
                familyTreeInstance.current = new FamilyTree(treeContainer.current, {
                    nodes: nodes,
                    mode: 'light',
                    template: 'custom',
                    orientation: FamilyTree.orientation.top,
                    nodeBinding: {
                        field_0: 'name',
                        field_1: 'birthYear',
                        field_2: 'deathYear',
                        img_0: 'img'
                    },
                    nodeMenu: null as any,
                    nodeMouseClick: FamilyTree.action.none,
                    toolbar: { zoom: true, fit: true, expandAll: true },
                    tags: {
                        male: { template: 'male_template' },
                        female: { template: 'female_template' },
                        other: { template: 'other_template' },
                        deceased: { template: 'deceased_template' }
                    }
                });

                // Intercept ALL click events — route to our side-view, never to BalkansGraph's UI
                familyTreeInstance.current.on('click', (_sender: any, args: any) => {
                    const nodeId = args?.node?.id ?? args?.id;
                    if (nodeId && onNodeClick) {
                        onNodeClick(nodeId);
                    }
                    // Always return false to prevent BalkansGraph from opening its own UI
                    return false;
                });

                // Also suppress 'nodeClick' (some versions use a different event)
                familyTreeInstance.current.on('nodeClick', (_sender: any, args: any) => {
                    const nodeId = args?.node?.id ?? args?.id;
                    if (nodeId && onNodeClick) {
                        onNodeClick(nodeId);
                    }
                    return false;
                });
            } catch (err) {
                console.error('FT init error:', err);
            }
        } else {
            // Smoothly update nodes if instance exists
            try {
                familyTreeInstance.current.load(nodes);
            } catch (err) {
                console.error('FT load error:', err);
            }
        }

        setIsLoading(false);
    }, [rootPerson, onNodeEdit, onAddRelative, onNodeClick]);

    // Separate unmount cleanup
    useEffect(() => {
        return () => {
            if (familyTreeInstance.current) {
                try {
                    const inst = familyTreeInstance.current;
                    familyTreeInstance.current = null;
                    if (typeof inst.destroy === 'function') {
                        inst.destroy();
                    }
                } catch (error) {
                    if (!(error instanceof TypeError && error.message.includes('resize'))) {
                        console.error('Error destroying FamilyTree instance:', error);
                    }
                }
            }
        };
    }, []);

    return (
        <div className="w-full h-full relative">
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-stone-50 bg-opacity-75 z-50">
                    <div className="text-stone-600 text-lg font-medium">Loading family tree...</div>
                </div>
            )}
            <div
                ref={treeContainer}
                className="w-full h-full"
                style={{ minHeight: '600px' }}
            />
        </div>
    );
};

export default FamilyTreeView;
