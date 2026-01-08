import { RawCallFrame, NormalizedCall } from "./types.js";

export function normalizeCallFrame(frame: RawCallFrame): NormalizedCall {
    return {
        type: frame.type,
        from: frame.from,
        to: frame.to,
        gasUsed: Number(frame.gasUsed),
        children: (frame.calls || []).map(normalizeCallFrame)
    };
}