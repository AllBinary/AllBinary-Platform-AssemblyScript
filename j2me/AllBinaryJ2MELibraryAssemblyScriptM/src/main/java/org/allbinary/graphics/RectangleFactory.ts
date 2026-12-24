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
// package org.allbinary.graphics

@global export class RectangleFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.RectangleFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RectangleFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); RectangleFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RectangleFactory.jclinitDone = true;
        RectangleFactory.jclinit_SINGLETON(); if (JThrowable.pending !== null) return;
        RectangleFactory.jclinit_ARRAY_OF_ARRAYS(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_SINGLETON: Rectangle | null = null;
    static get SINGLETON(): Rectangle | null {
        RectangleFactory.jclinit();
        return RectangleFactory.jv_SINGLETON;
    }
    static set SINGLETON(value: Rectangle | null) {
        RectangleFactory.jclinit();
        RectangleFactory.jv_SINGLETON = value;
    }
    static jclinit_SINGLETON(): void {
        RectangleFactory.jv_SINGLETON = new Rectangle().jinit_Rectangle_3(jnp<PointFactory | null>(PointFactory.getInstance()).ZERO_ZERO, 0, 0);
    }
    @lazy static jv_ARRAY_OF_ARRAYS: StaticArray<StaticArray<Rectangle | null> | null> | null = null;
    static get ARRAY_OF_ARRAYS(): StaticArray<StaticArray<Rectangle | null> | null> | null {
        RectangleFactory.jclinit();
        return RectangleFactory.jv_ARRAY_OF_ARRAYS;
    }
    static set ARRAY_OF_ARRAYS(value: StaticArray<StaticArray<Rectangle | null> | null> | null) {
        RectangleFactory.jclinit();
        RectangleFactory.jv_ARRAY_OF_ARRAYS = value;
    }
    static jclinit_ARRAY_OF_ARRAYS(): void {
        RectangleFactory.jv_ARRAY_OF_ARRAYS = JArrays.new2<Rectangle | null>(0, 0);
    }

    jinit_RectangleFactory_0(): RectangleFactory {
        super.jinit_JObject_0();
        return this;
    }
}

