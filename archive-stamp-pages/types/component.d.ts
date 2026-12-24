export type ControlId = "motif" | "undo";
export type OutputId = "archive-stamp-pages" | "pages" | "status" | "story-line" | "summary";
export type ComponentSlug = "archive-stamp-pages";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
