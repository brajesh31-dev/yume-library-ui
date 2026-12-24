export type ControlId = "first" | "second";
export type OutputId = "exhibit-emblem-conflict" | "result" | "status" | "story-line" | "summary";
export type ComponentSlug = "exhibit-emblem-conflict";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
