/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.logic
// import org.allbinary.util.ABHashMap
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.ABStack
// import org.allbinary.util.ABVector

//ActualPlatform
@global export class StdUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.StdUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StdUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); StdUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StdUtil.jclinitDone = true;
        StdUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StdUtil | null = null;
    static get instance(): StdUtil | null {
        StdUtil.jclinit();
        return StdUtil.jv_instance;
    }
    static set instance(value: StdUtil | null) {
        StdUtil.jclinit();
        StdUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        StdUtil.jv_instance = new StdUtil().jinit_StdUtil_0();
    }
    EMPTY_VECTOR: ABVector | null = null;
    NULL_TABLE: ABHashtable | null = null;
    NULL_MAP: ABHashMap | null = null;

    jfields_StdUtil(): void {
    this.EMPTY_VECTOR = this.createVector();
    this.NULL_TABLE = this.createHashtable();
    this.NULL_MAP = this.createHashMap();
    }

    jinit_StdUtil_0(): StdUtil {
        super.jinit_JObject_0();
        this.jfields_StdUtil();
        return this;
    }
    

    static getInstance(): StdUtil | null {
        return StdUtil.instance;
    }
    

    createStack(): ABStack | null {
        if (JThrowable.pending !== null) return null;
        return new ABStack().jinit_ABStack_0();
    }
    

    createVector(): ABVector | null {
        if (JThrowable.pending !== null) return null;
        return new ABVector().jinit_ABVector_0();
    }
    

    createHashtable(): ABHashtable | null {
        if (JThrowable.pending !== null) return null;
        return new ABHashtable().jinit_ABHashtable_0();
    }
    

    createHashMap(): ABHashMap | null {
        if (JThrowable.pending !== null) return null;
        return new ABHashMap().jinit_ABHashMap_0();
    }
}

