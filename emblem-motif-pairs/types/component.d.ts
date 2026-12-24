export type ControlId = "reset";
export type OutputId = "cards" | "emblem-motif-pairs" | "status" | "story-line" | "summary";
export type ComponentSlug = "emblem-motif-pairs";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
