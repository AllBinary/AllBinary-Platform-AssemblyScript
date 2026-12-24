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
// import org.allbinary.logic.string.StringUtil

@global export class SmallBasicColorCacheFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.color.SmallBasicColorCacheFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (SmallBasicColorCacheFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); SmallBasicColorCacheFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        SmallBasicColorCacheFactory.jclinitDone = true;
        SmallBasicColorCacheFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: SmallBasicColorCacheFactory | null = null;
    static get instance(): SmallBasicColorCacheFactory | null {
        SmallBasicColorCacheFactory.jclinit();
        return SmallBasicColorCacheFactory.jv_instance;
    }
    static set instance(value: SmallBasicColorCacheFactory | null) {
        SmallBasicColorCacheFactory.jclinit();
        SmallBasicColorCacheFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        SmallBasicColorCacheFactory.jv_instance = new SmallBasicColorCacheFactory().jinit_SmallBasicColorCacheFactory_0();
    }
    SIZE: i32 = 0;
    INDEX_TO_COLOR: StaticArray<i32> | null = null;
    BASIC_COLOR_ARRAY: StaticArray<BasicColor | null> | null = null;
    colorIndex: i32 = 0;

    jfields_SmallBasicColorCacheFactory(): void {
    this.SIZE = 255;
    this.INDEX_TO_COLOR = new StaticArray<i32>(this.SIZE);
    this.BASIC_COLOR_ARRAY = new StaticArray<BasicColor | null>(this.SIZE);
    this.colorIndex = 0;
    }
    

    static getInstance(): SmallBasicColorCacheFactory | null {
        return SmallBasicColorCacheFactory.instance;
    }
    

    jinit_SmallBasicColorCacheFactory_0(): SmallBasicColorCacheFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_SmallBasicColorCacheFactory();
        return this;
    }
    

    add(basicDefaultColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        JArrays.put(this.BASIC_COLOR_ARRAY, this.colorIndex, basicDefaultColor); if (JThrowable.pending !== null) return;
        JArrays.put(this.INDEX_TO_COLOR, this.colorIndex, basicDefaultColor!.intValue()); if (JThrowable.pending !== null) return;
        this.colorIndex++;
    }
    

    getAndOrCreate(colorAsInt: i32): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        let basicColor: BasicColor | null = null;
        for (let index: i32 = 0; index < this.SIZE; index++) {
            if (JArrays.get(this.INDEX_TO_COLOR, index) == colorAsInt) { if (JThrowable.pending !== null) return null;
                return JArrays.get(this.BASIC_COLOR_ARRAY, index);
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        let ALPHA_MASK: i32 = (<i32><u32>0xFF000000);
        { const jt = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).createInstanceAN(colorAsInt & ALPHA_MASK, colorAsInt & 0x00FFFFFF, jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING); if (JThrowable.pending !== null) return null; basicColor = jt; }; if (JThrowable.pending !== null) return null;
        this.add(basicColor); if (JThrowable.pending !== null) return null;
        return basicColor;
    }
}

