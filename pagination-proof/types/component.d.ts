export type ControlId = "group" | "per" | "total";
export type OutputId = "pagination-proof" | "result" | "status" | "story-line" | "summary";
export type ComponentSlug = "pagination-proof";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
