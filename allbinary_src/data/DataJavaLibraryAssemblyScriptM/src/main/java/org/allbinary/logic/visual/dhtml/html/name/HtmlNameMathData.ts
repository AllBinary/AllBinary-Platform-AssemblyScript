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
// package org.allbinary.logic.visual.dhtml.html.name

@global export class HtmlNameMathData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.dhtml.html.name.HtmlNameMathData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (HtmlNameMathData.jclinitDone) return;
        const jsaved = JThrowable.take(); HtmlNameMathData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        HtmlNameMathData.jclinitDone = true;
        HtmlNameMathData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: HtmlNameMathData | null = null;
    static get instance(): HtmlNameMathData | null {
        HtmlNameMathData.jclinit();
        return HtmlNameMathData.jv_instance;
    }
    static set instance(value: HtmlNameMathData | null) {
        HtmlNameMathData.jclinit();
        HtmlNameMathData.jv_instance = value;
    }
    static jclinit_instance(): void {
        HtmlNameMathData.jv_instance = new HtmlNameMathData().jinit_HtmlNameMathData_0();
    }
    EQUALS: string | null = null;
    PLUS: string | null = null;
    MINUS: string | null = null;
    DIVIDE: string | null = null;
    MULTIPLY: string | null = null;

    jfields_HtmlNameMathData(): void {
    this.EQUALS = "_EQUALS_";
    this.PLUS = "_PLUS_";
    this.MINUS = "_MINUS_";
    this.DIVIDE = "_DIVIDE_";
    this.MULTIPLY = "_MULTIPLY_";
    }
    

    static getInstance(): HtmlNameMathData | null {
        return HtmlNameMathData.instance;
    }
    

    jinit_HtmlNameMathData_0(): HtmlNameMathData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_HtmlNameMathData();
        return this;
    }
}

