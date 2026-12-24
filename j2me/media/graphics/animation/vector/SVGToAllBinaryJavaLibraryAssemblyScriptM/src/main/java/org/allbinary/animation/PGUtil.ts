// Generated Code Do Not Modify
// package org.allbinary.animation

@global export class PGUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.PGUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PGUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); PGUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PGUtil.jclinitDone = true;
        PGUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PGUtil | null = null;
    static get instance(): PGUtil | null {
        PGUtil.jclinit();
        return PGUtil.jv_instance;
    }
    static set instance(value: PGUtil | null) {
        PGUtil.jclinit();
        PGUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        PGUtil.jv_instance = new PGUtil().jinit_PGUtil_0();
    }

    jinit_PGUtil_0(): PGUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): PGUtil | null {
        return PGUtil.instance;
    }
    

    flattenCubicBezier(x0: i32, y0: i32, x1: i32, y1: i32, x2: i32, y2: i32, x3: i32, y3: i32, outX: StaticArray<i32> | null, outY: StaticArray<i32> | null, count: StaticArray<i32> | null, maxPoints: i32): void {
        if (JThrowable.pending !== null) return;
        let fixedPoint: FixedPoint | null = FixedPoint.getInstance(); if (JThrowable.pending !== null) return;
        let steps: i32 = 10;
        for (let i: i32 = 1; i <= steps; i++) {
            let t: i32 = fixedPoint!.div(fixedPoint!.toFixed_1_double((<f64>(i))), fixedPoint!.toFixed_1_double(steps)); if (JThrowable.pending !== null) return;
            let mt: i32 = fixedPoint!.ONE - t;
            let mt3: i32 = fixedPoint!.mul(fixedPoint!.mul(mt, mt), mt); if (JThrowable.pending !== null) return;
            let mt2t3: i32 = 3 * fixedPoint!.mul(fixedPoint!.mul(mt, mt), t); if (JThrowable.pending !== null) return;
            let mtt23: i32 = 3 * fixedPoint!.mul(fixedPoint!.mul(mt, t), t); if (JThrowable.pending !== null) return;
            let t3: i32 = fixedPoint!.mul(fixedPoint!.mul(t, t), t); if (JThrowable.pending !== null) return;
            let x: i32 = fixedPoint!.mul(mt3, x0) + fixedPoint!.mul(mt2t3, x1) + fixedPoint!.mul(mtt23, x2) + fixedPoint!.mul(t3, x3); if (JThrowable.pending !== null) return;
            let y: i32 = fixedPoint!.mul(mt3, y0) + fixedPoint!.mul(mt2t3, y1) + fixedPoint!.mul(mtt23, y2) + fixedPoint!.mul(t3, y3); if (JThrowable.pending !== null) return;
            if (JArrays.get(count, 0) < maxPoints) { if (JThrowable.pending !== null) return;
                JArrays.put(outX, JArrays.get(count, 0), x); if (JThrowable.pending !== null) return;
                JArrays.put(outY, JArrays.get(count, 0), y); if (JThrowable.pending !== null) return;
                JArrays.at(count, 0)[JArrays.ci]++; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

