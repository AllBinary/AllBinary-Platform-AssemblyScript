// Generated Code Do Not Modify
// package org.allbinary.animation
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.logic.StdUtil

@global export class PathParser extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.PathParser";
    }

    jinit_PathParser_0(): PathParser {
        super.jinit_JObject_0();
        return this;
    }
    

    static tokenize(d: string | null): StaticArray<string | null> | null {
        if (JThrowable.pending !== null) return null;
        let tokens: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        let sb: JStringBuffer | null = new JStringBuffer().jinit_JStringBuffer_0(); if (JThrowable.pending !== null) return null;
        for (let i: i32 = 0; (i < JString.length0(d)) && JThrowable.pending === null; i++) {
            let c: u16 = JString.charAt1(d, i); if (JThrowable.pending !== null) return null;
            if (c == (<u16>0x20) || c == (<u16>0x2C) || c == (<u16>0x09) || c == (<u16>0x0A) || c == (<u16>0x0D)) {
                if (sb!.length() > 0) { if (JThrowable.pending !== null) return null;
                    tokens!.add(JObject.jtoString(sb)); if (JThrowable.pending !== null) return null;
                    sb!.setLength1(0); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } else if (c == (<u16>0x4D) || c == (<u16>0x6D) || c == (<u16>0x4C) || c == (<u16>0x6C) || c == (<u16>0x56) || c == (<u16>0x76) || c == (<u16>0x43) || c == (<u16>0x63) || c == (<u16>0x5A) || c == (<u16>0x7A)) {
                if (sb!.length() > 0) { if (JThrowable.pending !== null) return null;
                    tokens!.add(JObject.jtoString(sb)); if (JThrowable.pending !== null) return null;
                    sb!.setLength1(0); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
                tokens!.add(JString.valueOf1(c)); if (JThrowable.pending !== null) return null;
            } else {
                sb!.append1(c); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        if (sb!.length() > 0) { if (JThrowable.pending !== null) return null;
            tokens!.add(JObject.jtoString(sb)); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        let res: StaticArray<string | null> | null = new StaticArray<string | null>(tokens!.size()); if (JThrowable.pending !== null) return null;
        tokens!.toArrayType(changetype<StaticArray<Object | null> | null>(res)); if (JThrowable.pending !== null) return null;
        return res;
    }
    

    static parsePath(d: string | null, outX: StaticArray<i32> | null, outY: StaticArray<i32> | null, maxPoints: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        let tokens: StaticArray<string | null> | null = PathParser.tokenize(d); if (JThrowable.pending !== null) return 0;
        let count: StaticArray<i32> | null = StaticArray.fromArray<i32>([0]);
        let fixedPoint: FixedPoint | null = FixedPoint.getInstance(); if (JThrowable.pending !== null) return 0;
        let curX: i32 = 0;
        let curY: i32 = 0;
        let startX: i32 = 0;
        let startY: i32 = 0;
        let idx: i32 = 0;
        while (idx < tokens!.length) {
            let tok: string | null = JArrays.get(tokens, idx++); if (JThrowable.pending !== null) return 0;
            let cmd: u16 = JString.charAt1(tok, 0); if (JThrowable.pending !== null) return 0;
            if (cmd == (<u16>0x4D) || cmd == (<u16>0x6D)) {
                let x: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                let y: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                if (cmd == (<u16>0x6D)) {
                    x += curX;
                    y += curY;
                }
                curX = x;
                curY = y;
                startX = x;
                startY = y;
                JArrays.put(outX, JArrays.get(count, 0), curX); if (JThrowable.pending !== null) return 0;
                JArrays.put(outY, JArrays.get(count, 0), curY); if (JThrowable.pending !== null) return 0;
                JArrays.at(count, 0)[JArrays.ci]++; if (JThrowable.pending !== null) return 0;
            } else if (cmd == (<u16>0x4C) || cmd == (<u16>0x6C)) {
                let x: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                let y: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                if (cmd == (<u16>0x6C)) {
                    x += curX;
                    y += curY;
                }
                curX = x;
                curY = y;
                JArrays.put(outX, JArrays.get(count, 0), curX); if (JThrowable.pending !== null) return 0;
                JArrays.put(outY, JArrays.get(count, 0), curY); if (JThrowable.pending !== null) return 0;
                JArrays.at(count, 0)[JArrays.ci]++; if (JThrowable.pending !== null) return 0;
            } else if (cmd == (<u16>0x56) || cmd == (<u16>0x76)) {
                let y: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                if (cmd == (<u16>0x76)) {
                    y += curY;
                }
                curY = y;
                JArrays.put(outX, JArrays.get(count, 0), curX); if (JThrowable.pending !== null) return 0;
                JArrays.put(outY, JArrays.get(count, 0), curY); if (JThrowable.pending !== null) return 0;
                JArrays.at(count, 0)[JArrays.ci]++; if (JThrowable.pending !== null) return 0;
            } else if (cmd == (<u16>0x43) || cmd == (<u16>0x63)) {
                let x1: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                let y1: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                let x2: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                let y2: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                let x3: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                let y3: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                if (cmd == (<u16>0x63)) {
                    x1 += curX;
                    y1 += curY;
                    x2 += curX;
                    y2 += curY;
                    x3 += curX;
                    y3 += curY;
                }
                jnp<PGUtil | null>(PGUtil.getInstance()).flattenCubicBezier(curX, curY, x1, y1, x2, y2, x3, y3, outX, outY, count, maxPoints); if (JThrowable.pending !== null) return 0;
                curX = x3;
                curY = y3;
            } else if (cmd == (<u16>0x5A) || cmd == (<u16>0x7A)) {
                curX = startX;
                curY = startY;
                JArrays.put(outX, JArrays.get(count, 0), curX); if (JThrowable.pending !== null) return 0;
                JArrays.put(outY, JArrays.get(count, 0), curY); if (JThrowable.pending !== null) return 0;
                JArrays.at(count, 0)[JArrays.ci]++; if (JThrowable.pending !== null) return 0;
            } if (JThrowable.pending !== null) return 0;
            while ((idx < tokens!.length && !PathParser.isCommand(JArrays.get(tokens, idx))) && JThrowable.pending === null) {
                if (cmd == (<u16>0x4D) || cmd == (<u16>0x6D) || cmd == (<u16>0x4C) || cmd == (<u16>0x6C)) {
                    let x: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                    let y: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                    if (cmd == (<u16>0x6D) || cmd == (<u16>0x6C)) {
                        x += curX;
                        y += curY;
                    }
                    curX = x;
                    curY = y;
                    JArrays.put(outX, JArrays.get(count, 0), curX); if (JThrowable.pending !== null) return 0;
                    JArrays.put(outY, JArrays.get(count, 0), curY); if (JThrowable.pending !== null) return 0;
                    JArrays.at(count, 0)[JArrays.ci]++; if (JThrowable.pending !== null) return 0;
                } else if (cmd == (<u16>0x56) || cmd == (<u16>0x76)) {
                    let y: i32 = fixedPoint!.toFixed_1_double(JDouble.parseDouble(JArrays.get(tokens, idx++))); if (JThrowable.pending !== null) return 0;
                    if (cmd == (<u16>0x76)) {
                        y += curY;
                    }
                    curY = y;
                    JArrays.put(outX, JArrays.get(count, 0), curX); if (JThrowable.pending !== null) return 0;
                    JArrays.put(outY, JArrays.get(count, 0), curY); if (JThrowable.pending !== null) return 0;
                    JArrays.at(count, 0)[JArrays.ci]++; if (JThrowable.pending !== null) return 0;
                } if (JThrowable.pending !== null) return 0;
            } if (JThrowable.pending !== null) return 0;
        } if (JThrowable.pending !== null) return 0;
        return JArrays.get(count, 0);
    }
    

    static isCommand(tok: string | null): bool {
        if (JThrowable.pending !== null) return false;
        let c: u16 = JString.charAt1(tok, 0); if (JThrowable.pending !== null) return false;
        return JString.indexOf1("MmLlVvCcZz", c) >= 0;
    }
}

