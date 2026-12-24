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
// package org.allbinary.logic.util.event
// import jsinterop.annotations.JsType
// import org.allbinary.logic.NullUtil
// import jsinterop.annotations.JsMethod
// import jsinterop.annotations.JsConstructor
// import jsinterop.annotations.JsProperty

@global export class AllBinaryEventObject extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.util.event.AllBinaryEventObject";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AllBinaryEventObject.jclinitDone) return;
        const jsaved = JThrowable.take(); AllBinaryEventObject.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AllBinaryEventObject.jclinitDone = true;
        AllBinaryEventObject.jclinit_NULL_EVENT(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_EVENT: AllBinaryEventObject | null = null;
    static get NULL_EVENT(): AllBinaryEventObject | null {
        AllBinaryEventObject.jclinit();
        return AllBinaryEventObject.jv_NULL_EVENT;
    }
    static set NULL_EVENT(value: AllBinaryEventObject | null) {
        AllBinaryEventObject.jclinit();
        AllBinaryEventObject.jv_NULL_EVENT = value;
    }
    static jclinit_NULL_EVENT(): void {
        AllBinaryEventObject.jv_NULL_EVENT = new AllBinaryEventObject().jinit_AllBinaryEventObject_1(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT);
    }
    source: Object | null = null;

    jfields_AllBinaryEventObject(): void {
    
    }
    

    jinit_AllBinaryEventObject_1(anyType: Object | null): AllBinaryEventObject {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AllBinaryEventObject();
        this.source = anyType;
        return this;
    }
    

    getSource(): Object | null {
        return this.source;
    }
    

    setSource(source: Object | null): void {
        if (JThrowable.pending !== null) return;
        this.source = source;
    }
}

