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
// import javax.microedition.lcdui.Graphics

@global export class BasicColorSetUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.color.BasicColorSetUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (BasicColorSetUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); BasicColorSetUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        BasicColorSetUtil.jclinitDone = true;
        BasicColorSetUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: BasicColorSetUtil | null = null;
    static get instance(): BasicColorSetUtil | null {
        BasicColorSetUtil.jclinit();
        return BasicColorSetUtil.jv_instance;
    }
    static set instance(value: BasicColorSetUtil | null) {
        BasicColorSetUtil.jclinit();
        BasicColorSetUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        BasicColorSetUtil.jv_instance = new BasicColorSetUtil().jinit_BasicColorSetUtil_0();
    }
    

    static getInstance(): BasicColorSetUtil | null {
        return BasicColorSetUtil.instance;
    }
    

    jinit_BasicColorSetUtil_0(): BasicColorSetUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    setBasicColorP(graphics: Graphics | null, basicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        graphics!.setColor(basicColor!.intValue()); if (JThrowable.pending !== null) return;
    }
    

    setBasicColorP3(graphics: Graphics | null, basicColor: BasicColor | null, value: i32): void {
        if (JThrowable.pending !== null) return;
        graphics!.setColor(value); if (JThrowable.pending !== null) return;
    }
}

