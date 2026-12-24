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
// package org.allbinary
// import java.util.HashMap
// import java.util.Map
// import java.util.Set

//J2SEForJ2ME
@global export class J2SEUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.J2SEUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (J2SEUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); J2SEUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        J2SEUtil.jclinitDone = true;
        J2SEUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: J2SEUtil | null = null;
    static get instance(): J2SEUtil | null {
        J2SEUtil.jclinit();
        return J2SEUtil.jv_instance;
    }
    static set instance(value: J2SEUtil | null) {
        J2SEUtil.jclinit();
        J2SEUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        J2SEUtil.jv_instance = new J2SEUtil().jinit_J2SEUtil_0();
    }

    jinit_J2SEUtil_0(): J2SEUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): J2SEUtil | null {
        return J2SEUtil.instance;
    }
    

    getHashMapAsArray(hashMap: JHashMap | null): StaticArray<Object | null> | null {
        if (JThrowable.pending !== null) return null;
        let objectArray: StaticArray<Object | null> | null = jnp(hashMap!.keySet()).toArray(); if (JThrowable.pending !== null) return null;
        return objectArray;
    }
    

    getMapAsArray(map: JMap | null): StaticArray<Object | null> | null {
        if (JThrowable.pending !== null) return null;
        let objectArray: StaticArray<Object | null> | null = jnp(map!.keySet()).toArray(); if (JThrowable.pending !== null) return null;
        return objectArray;
    }
    

    getSetAsArray(set: JSet | null): StaticArray<Object | null> | null {
        if (JThrowable.pending !== null) return null;
        let objectArray: StaticArray<Object | null> | null = set!.toArray(); if (JThrowable.pending !== null) return null;
        return objectArray;
    }
}

