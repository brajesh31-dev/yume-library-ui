export type ControlId = "add" | "caption" | "undo";
export type OutputId = "archive-caption-notes" | "list" | "status" | "story-line" | "summary";
export type ComponentSlug = "archive-caption-notes";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
