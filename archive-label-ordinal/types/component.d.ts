export type ControlId = "sort";
export type OutputId = "archive-label-ordinal" | "list" | "status" | "story-line" | "summary";
export type ComponentSlug = "archive-label-ordinal";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
