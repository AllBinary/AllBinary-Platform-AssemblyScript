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
// package org.allbinary.util
// import jsinterop.annotations.JsType
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.string.CommonLabels
// import jsinterop.annotations.JsMethod
// import jsinterop.annotations.JsConstructor
// import jsinterop.annotations.JsProperty

@global export class CircularIndexUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.util.CircularIndexUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CircularIndexUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); CircularIndexUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CircularIndexUtil.jclinitDone = true;
        CircularIndexUtil.jclinit_NULL_CIRCULAR_INDEX_UTIL(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_CIRCULAR_INDEX_UTIL: CircularIndexUtil | null = null;
    static get NULL_CIRCULAR_INDEX_UTIL(): CircularIndexUtil | null {
        CircularIndexUtil.jclinit();
        return CircularIndexUtil.jv_NULL_CIRCULAR_INDEX_UTIL;
    }
    static set NULL_CIRCULAR_INDEX_UTIL(value: CircularIndexUtil | null) {
        CircularIndexUtil.jclinit();
        CircularIndexUtil.jv_NULL_CIRCULAR_INDEX_UTIL = value;
    }
    static jclinit_NULL_CIRCULAR_INDEX_UTIL(): void {
        CircularIndexUtil.jv_NULL_CIRCULAR_INDEX_UTIL = new CircularIndexUtil().jinit_CircularIndexUtil_2(0, 0);
    }
    index: i32 = 0;
    lastIndex: i32 = 0;
    size: i32 = 0;

    jfields_CircularIndexUtil(): void {
    this.index = 0;
    this.lastIndex = 0;
    this.size = 0;
    }
    

    jinit_CircularIndexUtil_2(index: i32, size: i32): CircularIndexUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_CircularIndexUtil();
        this.setSize(size); if (JThrowable.pending !== null) return this;
        this.setIndex(index); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    next(): i32 {
        if (JThrowable.pending !== null) return 0;
        if (this.index >= this.lastIndex) {
            this.index = 0;
        } else {
            this.index++;
        }
        return this.index;
    }
    

    previous(): i32 {
        if (JThrowable.pending !== null) return 0;
        if (this.index < 1) {
            this.index = this.lastIndex;
        } else {
            this.index--;
        }
        return this.index;
    }
    

    setIndex(index: i32): void {
        if (JThrowable.pending !== null) return;
        if (index > this.lastIndex) {
            return;
        }
        this.index = index;
    }
    

    getIndex(): i32 {
        return this.index;
    }
    

    static createInstance(max_: i32): CircularIndexUtil | null {
        if (JThrowable.pending !== null) return null;
        return new CircularIndexUtil().jinit_CircularIndexUtil_2(0, max_);
    }
    

    static createInstanceAt(index: i32, max_: i32): CircularIndexUtil | null {
        if (JThrowable.pending !== null) return null;
        return new CircularIndexUtil().jinit_CircularIndexUtil_2(index, max_);
    }
    

    setSize(size: i32): void {
        if (JThrowable.pending !== null) return;
        this.size = size;
        this.lastIndex = size - 1;
        this.index = 0;
    }
    

    getSize(): i32 {
        return this.size;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        return JObject.jtoString(jnp(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(jnp<CommonLabels | null>(CommonLabels.getInstance()).INDEX_LABEL)).appendint(this.index)).append("lastIndex: ")).appendint(this.lastIndex)).append("size: ")).appendint(this.size));
    }
}

