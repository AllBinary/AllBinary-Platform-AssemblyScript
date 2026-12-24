// Generated Code Do Not Modify
// package org.allbinary.animation

@global export class FixedPoint extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.FixedPoint";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FixedPoint.jclinitDone) return;
        const jsaved = JThrowable.take(); FixedPoint.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FixedPoint.jclinitDone = true;
        FixedPoint.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FixedPoint | null = null;
    static get instance(): FixedPoint | null {
        FixedPoint.jclinit();
        return FixedPoint.jv_instance;
    }
    static set instance(value: FixedPoint | null) {
        FixedPoint.jclinit();
        FixedPoint.jv_instance = value;
    }
    static jclinit_instance(): void {
        FixedPoint.jv_instance = new FixedPoint().jinit_FixedPoint_0();
    }
    ONE: i32 = 0;

    jfields_FixedPoint(): void {
    this.ONE = 1 << 16;
    }

    jinit_FixedPoint_0(): FixedPoint {
        super.jinit_JObject_0();
        this.jfields_FixedPoint();
        return this;
    }
    

    static getInstance(): FixedPoint | null {
        return FixedPoint.instance;
    }
    

    toFixed_1_double(val: f64): i32 {
        return JMath.toInt((val * 65536.0));
    }
    

    toFixed_1_float(val: f32): i32 {
        return JMath.toInt((val * (<f32>65536.0)));
    }
    

    mul(a: i32, b: i32): i32 {
        return (<i32>((((<i64>(a)) * (<i64>(b))) >> 16)));
    }
    

    div(a: i32, b: i32): i32 {
        return (<i32>((jldiv(<i64>((((<i64>(a))) << 16)), <i64>((<i64>(b)))))));
    }
    

    toInt(fixed: i32): i32 {
        return fixed >> 16;
    }
}

