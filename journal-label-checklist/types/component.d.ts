export type ControlId = "clear";
export type OutputId = "journal-label-checklist" | "status" | "story-line" | "summary" | "tasks";
export type ComponentSlug = "journal-label-checklist";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
