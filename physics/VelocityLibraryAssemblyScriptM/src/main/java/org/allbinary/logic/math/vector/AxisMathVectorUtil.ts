/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.logic.math.vector
// import org.allbinary.math.NoDecimalTrigTable

@global export class AxisMathVectorUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.math.vector.AxisMathVectorUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AxisMathVectorUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); AxisMathVectorUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AxisMathVectorUtil.jclinitDone = true;
        AxisMathVectorUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AxisMathVectorUtil | null = null;
    static get instance(): AxisMathVectorUtil | null {
        AxisMathVectorUtil.jclinit();
        return AxisMathVectorUtil.jv_instance;
    }
    static set instance(value: AxisMathVectorUtil | null) {
        AxisMathVectorUtil.jclinit();
        AxisMathVectorUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        AxisMathVectorUtil.jv_instance = new AxisMathVectorUtil().jinit_AxisMathVectorUtil_0();
    }
    noDecimalTrigTable: NoDecimalTrigTable | null = null;

    jfields_AxisMathVectorUtil(): void {
    this.noDecimalTrigTable = NoDecimalTrigTable.getInstance();
    }

    jinit_AxisMathVectorUtil_0(): AxisMathVectorUtil {
        super.jinit_JObject_0();
        this.jfields_AxisMathVectorUtil();
        return this;
    }
    

    static getInstance(): AxisMathVectorUtil | null {
        return AxisMathVectorUtil.instance;
    }
    

    calculateX(magnitude: i64, angle: i32): i64 {
        if (JThrowable.pending !== null) return 0;
        return magnitude * this.noDecimalTrigTable!.cos(angle) / (<i64>10);
    }
    

    calculateY(magnitude: i64, angle: i32): i64 {
        if (JThrowable.pending !== null) return 0;
        return magnitude * this.noDecimalTrigTable!.sin(angle) / (<i64>10);
    }
    

    calculateZ(magnitude: i64, otherAngle: i32): i64 {
        if (JThrowable.pending !== null) return 0;
        return magnitude * this.noDecimalTrigTable!.sin(otherAngle) / (<i64>10);
    }
}

