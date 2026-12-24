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
// package org.allbinary.logic.visual.dhtml.style

@global export class StyleData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.dhtml.style.StyleData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (StyleData.jclinitDone) return;
        const jsaved = JThrowable.take(); StyleData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        StyleData.jclinitDone = true;
        StyleData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: StyleData | null = null;
    static get instance(): StyleData | null {
        StyleData.jclinit();
        return StyleData.jv_instance;
    }
    static set instance(value: StyleData | null) {
        StyleData.jclinit();
        StyleData.jv_instance = value;
    }
    static jclinit_instance(): void {
        StyleData.jv_instance = new StyleData().jinit_StyleData_0();
    }
    NAME: string | null = null;
    NAMEMAXLEN: i32 = 0;

    jfields_StyleData(): void {
    this.NAME = "STYLE_NAME";
    this.NAMEMAXLEN = 255;
    }
    

    static getInstance(): StyleData | null {
        return StyleData.instance;
    }
    

    jinit_StyleData_0(): StyleData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_StyleData();
        return this;
    }
}

