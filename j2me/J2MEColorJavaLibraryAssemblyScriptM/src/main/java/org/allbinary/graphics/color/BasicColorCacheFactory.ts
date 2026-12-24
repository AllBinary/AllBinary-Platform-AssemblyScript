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
// package org.allbinary.graphics.color
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABHashtable

@global export class BasicColorCacheFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.color.BasicColorCacheFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicColorCacheFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicColorCacheFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicColorCacheFactory.jclinitDone = true;
        BasicColorCacheFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BasicColorCacheFactory | null = null;
    static get instance(): BasicColorCacheFactory | null {
        BasicColorCacheFactory.jclinit();
        return BasicColorCacheFactory.jv_instance;
    }
    static set instance(value: BasicColorCacheFactory | null) {
        BasicColorCacheFactory.jclinit();
        BasicColorCacheFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        BasicColorCacheFactory.jv_instance = new BasicColorCacheFactory().jinit_BasicColorCacheFactory_0();
    }
    hashtable: ABHashtable | null = null;

    jfields_BasicColorCacheFactory(): void {
    this.hashtable = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable();
    }
    

    static getInstance(): BasicColorCacheFactory | null {
        return BasicColorCacheFactory.instance;
    }
    

    jinit_BasicColorCacheFactory_0(): BasicColorCacheFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_BasicColorCacheFactory();
        return this;
    }
    

    add(basicDefaultColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        this.hashtable!.put(new JInteger().jinit_JInteger_1(basicDefaultColor!.intValue()), basicDefaultColor); if (JThrowable.pending !== null) return;
    }
    

    getAndOrCreate(integer: JInteger | null): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        let basicColor: BasicColor | null = changetype<BasicColor | null>(this.hashtable!.get(integer)); if (JThrowable.pending !== null) return null;
        if (basicColor == null) {
            { const jt = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).createInstance(integer!.intValue()); if (JThrowable.pending !== null) return null; basicColor = jt; }; if (JThrowable.pending !== null) return null;
            this.hashtable!.put(integer, basicColor); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return basicColor;
    }
}

