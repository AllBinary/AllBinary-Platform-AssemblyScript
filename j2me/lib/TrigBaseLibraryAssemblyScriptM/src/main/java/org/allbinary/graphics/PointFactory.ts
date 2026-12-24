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
// import jsinterop.annotations.JsType
// import jsinterop.annotations.JsMethod
// import jsinterop.annotations.JsConstructor
// import jsinterop.annotations.JsProperty

@global export class PointFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.PointFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PointFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); PointFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PointFactory.jclinitDone = true;
        PointFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PointFactory | null = null;
    static get instance(): PointFactory | null {
        PointFactory.jclinit();
        return PointFactory.jv_instance;
    }
    static set instance(value: PointFactory | null) {
        PointFactory.jclinit();
        PointFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        PointFactory.jv_instance = new PointFactory().jinit_PointFactory_0();
    }
    ZERO_ZERO: GPoint | null = null;

    jfields_PointFactory(): void {
    this.ZERO_ZERO = this.createXYZ(0, 0, 0);
    }
    

    static getInstance(): PointFactory | null {
        return PointFactory.instance;
    }
    

    init(): void {
    }
    

    jinit_PointFactory_0(): PointFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_PointFactory();
        return this;
    }
    

    createXY(x: i32, y: i32): GPoint | null {
        if (JThrowable.pending !== null) return null;
        return new GPoint().jinit_GPoint_3(x, y, 0);
    }
    

    createXYZ(x: i32, y: i32, z: i32): GPoint | null {
        if (JThrowable.pending !== null) return null;
        return new GPoint().jinit_GPoint_3(x, y, z);
    }
}

