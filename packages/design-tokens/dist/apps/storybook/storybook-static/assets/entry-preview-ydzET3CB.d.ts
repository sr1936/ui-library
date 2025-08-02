declare function pr(): Promise<void>;
declare var Er: ((m: any, l: any) => any)[];
declare function or(m: any): (l: any) => Promise<any>;
declare namespace ur {
    let renderer: string;
}
declare function ir(m: any, l: any): any;
declare function lr({ storyContext: m, unboundStoryFn: l, showMain: r, showException: a, forceRemount: n }: {
    storyContext: any;
    unboundStoryFn: any;
    showMain: any;
    showException: any;
    forceRemount: any;
}, t: any): Promise<() => Promise<void>>;
export { pr as beforeAll, Er as decorators, or as mount, ur as parameters, ir as render, lr as renderToCanvas };
