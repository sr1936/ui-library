declare var ae: ((r: any, e: any) => any)[];
declare var de: {
    [p]: {
        value: undefined;
        grid: boolean;
    };
} | {
    [p]: null;
};
declare var oe: {
    [p]: {
        values?: ({
            name: string;
            value: string;
        } | {
            name: string;
            value: string;
        })[] | undefined;
        grid: {
            cellSize: number;
            opacity: number;
            cellAmount: number;
        };
        disable: boolean;
    };
};
declare var p: string;
export { ae as decorators, de as initialGlobals, oe as parameters };
