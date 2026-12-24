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
// package org.allbinary.logic.math

@global export class BasicDecimal extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.math.BasicDecimal";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicDecimal.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicDecimal.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicDecimal.jclinitDone = true;
        BasicDecimal.jclinit_ZERO_BIGDECIMAL(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_ZERO_BIGDECIMAL: BasicDecimal | null = null;
    static get ZERO_BIGDECIMAL(): BasicDecimal | null {
        BasicDecimal.jclinit();
        return BasicDecimal.jv_ZERO_BIGDECIMAL;
    }
    static set ZERO_BIGDECIMAL(value: BasicDecimal | null) {
        BasicDecimal.jclinit();
        BasicDecimal.jv_ZERO_BIGDECIMAL = value;
    }
    static jclinit_ZERO_BIGDECIMAL(): void {
        BasicDecimal.jv_ZERO_BIGDECIMAL = new BasicDecimal().jinit_BasicDecimal_1(0);
    }
    units: i64 = 0;
    scaled: i32 = 0;
    factor: i32 = 0;
    factorValue: i32 = 0;

    jfields_BasicDecimal(): void {
    
    this.scaled = 0;
    this.factor = jnp<ScaleFactorFactory | null>(ScaleFactorFactory.getInstance()).DEFAULT_SCALE_FACTOR;
    this.factorValue = jnp<ScaleFactorFactory | null>(ScaleFactorFactory.getInstance()).DEFAULT_SCALE_VALUE;
    }
    

    static createBigDecimal(bigDecimal: BasicDecimal | null): BasicDecimal | null {
        if (JThrowable.pending !== null) return null;
        return new BasicDecimal().jinit_BasicDecimal_1(bigDecimal!.getUnscaled());
    }
    

    jinit_BasicDecimal_1(units: i64): BasicDecimal {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BasicDecimal();
        this.units = units;
        this.updateScaled(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setint(value: i32): void {
        if (JThrowable.pending !== null) return;
        this.units = (<i64>(value));
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    setlong(value: i64): void {
        if (JThrowable.pending !== null) return;
        this.units = value;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    set(bigDecimal: BasicDecimal | null): void {
        if (JThrowable.pending !== null) return;
        { const jt = bigDecimal!.getUnscaled(); if (JThrowable.pending !== null) return; this.units = jt; }; if (JThrowable.pending !== null) return;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    addint(value: i32): void {
        if (JThrowable.pending !== null) return;
        this.units = this.units + (<i64>(value));
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    addlong(value: i64): void {
        if (JThrowable.pending !== null) return;
        this.units = this.units + value;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    add(bigDecimal: BasicDecimal | null): void {
        if (JThrowable.pending !== null) return;
        { const jt = this.units + bigDecimal!.getUnscaled(); if (JThrowable.pending !== null) return; this.units = jt; }; if (JThrowable.pending !== null) return;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    subtractint(value: i32): void {
        if (JThrowable.pending !== null) return;
        this.units = this.units - (<i64>(value));
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    subtractlong(value: i64): void {
        if (JThrowable.pending !== null) return;
        this.units = this.units - value;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    subtract(bigDecimal: BasicDecimal | null): void {
        if (JThrowable.pending !== null) return;
        { const jt = this.units - bigDecimal!.getUnscaled(); if (JThrowable.pending !== null) return; this.units = jt; }; if (JThrowable.pending !== null) return;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    multiplyint(value: i32): void {
        if (JThrowable.pending !== null) return;
        this.units = this.units * (<i64>(value));
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    multiplylong(value: i64): void {
        if (JThrowable.pending !== null) return;
        this.units = this.units * value;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    multiply(bigDecimal: BasicDecimal | null): void {
        if (JThrowable.pending !== null) return;
        { const jt = this.units * bigDecimal!.getUnscaled(); if (JThrowable.pending !== null) return; this.units = jt; }; if (JThrowable.pending !== null) return;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    divideint(value: i32): void {
        if (JThrowable.pending !== null) return;
        { const jt = jldiv(<i64>(this.units), <i64>((<i64>(value)))); if (JThrowable.pending !== null) return; this.units = jt; }; if (JThrowable.pending !== null) return;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    dividelong(value: i64): void {
        if (JThrowable.pending !== null) return;
        { const jt = jldiv(<i64>(this.units), <i64>(value)); if (JThrowable.pending !== null) return; this.units = jt; }; if (JThrowable.pending !== null) return;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    divide(bigDecimal: BasicDecimal | null): void {
        if (JThrowable.pending !== null) return;
        { const jt = jldiv(<i64>(this.units), <i64>(bigDecimal!.getUnscaled())); if (JThrowable.pending !== null) return; this.units = jt; }; if (JThrowable.pending !== null) return;
        this.updateScaled(); if (JThrowable.pending !== null) return;
    }
    

    getUnscaled(): i64 {
        return this.units;
    }
    

    updateScaled(): void {
        if (JThrowable.pending !== null) return;
        { const jt = (<i32>((jldiv(<i64>(this.units), <i64>((<i64>(this.factorValue))))))); if (JThrowable.pending !== null) return; this.scaled = jt; }; if (JThrowable.pending !== null) return;
    }
    

    getScaled(): i32 {
        return this.scaled;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return JLong.toString1(this.units);
    }
    

    getScaledFactor(): i32 {
        return this.factor;
    }
    

    getScaledFactorValue(): i32 {
        return this.factorValue;
    }
}

