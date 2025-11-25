import { FormRow, FormSection } from './types'

export function findParentIdStartingWith(elementId: string, prefix: string): string | null {
    let element = document.getElementById(elementId)

    if (!element) return null
    let parent = element.parentElement;

    while (parent) {
        if (parent.id && parent.id.startsWith(prefix)) {
        return parent.id;
        }
        parent = parent.parentElement;
    }

    return null;
}

export function getSectionFromId(sectionId: string, sections: FormSection[]): FormSection | null {
    if (!sectionId) return null
    const section = sections.find(s => s.id === sectionId)
    if (!section) return null
    return section
}