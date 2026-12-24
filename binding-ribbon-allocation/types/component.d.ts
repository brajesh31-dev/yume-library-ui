export type ControlId = "blue" | "rose";
export type OutputId = "binding-ribbon-allocation" | "left" | "status" | "story-line" | "summary";
export type ComponentSlug = "binding-ribbon-allocation";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
