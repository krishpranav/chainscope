export type RawCallFrame = {
    type: string;
    from: string;
    to: string;
    gasUsed: string;
    input: string;
    calls?: RawCallFrame[];
};

export type NormalizedCall = {
    type: string;
    from: string;
    to: string;
    gasUsed: string;
    children: NormalizedCall[];
}