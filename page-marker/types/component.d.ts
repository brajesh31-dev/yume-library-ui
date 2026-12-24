export type ControlId = "current" | "export" | "next" | "restore" | "save" | "title" | "total";
export type OutputId = "current-out" | "marker" | "page-label" | "progress" | "progress-text" | "read-block" | "remaining" | "ribbon" | "speech" | "status";
export type ComponentSlug = "page-marker";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
