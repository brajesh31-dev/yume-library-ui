export type ControlId = "clear" | "favorites" | "genre" | "search" | "sort";
export type OutputId = "books" | "count" | "shelf" | "speech" | "status";
export type ComponentSlug = "shelf-index";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
