export type ControlId = "cols" | "rows";
export type OutputId = "catalog-card-grid" | "grid" | "status" | "story-line" | "summary";
export type ComponentSlug = "catalog-card-grid";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
