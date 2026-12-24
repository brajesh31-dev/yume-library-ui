export type ControlId = "check" | "reset";
export type OutputId = "chapter-caption-sequence" | "list" | "status" | "story-line" | "summary";
export type ComponentSlug = "chapter-caption-sequence";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
