// Generated Code Do Not Modify
// package org.allbinary.logic.math
// import jsinterop.annotations.JsType

@global export class MathUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.math.MathUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MathUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); MathUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MathUtil.jclinitDone = true;
        MathUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: MathUtil | null = null;
    static get instance(): MathUtil | null {
        MathUtil.jclinit();
        return MathUtil.jv_instance;
    }
    static set instance(value: MathUtil | null) {
        MathUtil.jclinit();
        MathUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        MathUtil.jv_instance = new MathUtil().jinit_MathUtil_0();
    }
    ACCURACY: i32 = 0;

    jfields_MathUtil(): void {
    this.ACCURACY = 100;
    }

    jinit_MathUtil_0(): MathUtil {
        super.jinit_JObject_0();
        this.jfields_MathUtil();
        return this;
    }
    

    static getInstance(): MathUtil | null {
        return MathUtil.instance;
    }
    

    getTotalDigits(digits: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        let total: i32 = 0;
        while (digits > 0) {
            digits = digits / 10; if (JThrowable.pending !== null) return 0;
            total++;
        } if (JThrowable.pending !== null) return 0;
        return total;
    }
    

    sqrt(value: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        if (value <= 1) {
            return value;
        }
        let accumulated: i32 = value >> 1;
        let result: i32 = (accumulated + (jidiv(<i32>(value), <i32>(accumulated)))) >> 1; if (JThrowable.pending !== null) return 0;
        do {
            accumulated = result;
            { const jt = (accumulated + (jidiv(<i32>(value), <i32>(accumulated)))) >> 1; if (JThrowable.pending !== null) return 0; result = jt; }; if (JThrowable.pending !== null) return 0;
        } while (accumulated > result); if (JThrowable.pending !== null) return 0;
        return accumulated;
    }
    

    sqrtd(x: i32): f64 {
        if (JThrowable.pending !== null) return 0.0;
        if (x == 0) {
            return (<f64>((<f32>0.0)));
        }
        if (x < 0) {
            return (<f64>(-(<f32>1.0)));
        }
        let result: f64 = (<f64>(x));
        for (let index: i32 = 0; index < this.ACCURACY; index++) {
            { const jt = (result + ((<f64>(x)) / result)) / 2.0; if (JThrowable.pending !== null) return 0.0; result = jt; }; if (JThrowable.pending !== null) return 0.0;
        } if (JThrowable.pending !== null) return 0.0;
        return result;
    }
    

    abs(value: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return ((value < 0) ? -value : value);
    }
    

    abslong(value: i64): i64 {
        if (JThrowable.pending !== null) return 0;
        return ((value < (<i64>0)) ? -value : value);
    }
    

    min(value: i32, value2: i32): i32 {
        return ((value <= value2) ? value : value2);
    }
    

    max(value: i32, value2: i32): i32 {
        return ((value >= value2) ? value : value2);
    }
}

