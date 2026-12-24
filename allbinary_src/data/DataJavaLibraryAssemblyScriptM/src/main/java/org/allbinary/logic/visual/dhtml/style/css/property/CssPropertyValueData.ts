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
// package org.allbinary.logic.visual.dhtml.style.css.property

@global export class CssPropertyValueData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.dhtml.style.css.property.CssPropertyValueData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CssPropertyValueData.jclinitDone) return;
        const jsaved = JThrowable.take(); CssPropertyValueData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CssPropertyValueData.jclinitDone = true;
        CssPropertyValueData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: CssPropertyValueData | null = null;
    static get instance(): CssPropertyValueData | null {
        CssPropertyValueData.jclinit();
        return CssPropertyValueData.jv_instance;
    }
    static set instance(value: CssPropertyValueData | null) {
        CssPropertyValueData.jclinit();
        CssPropertyValueData.jv_instance = value;
    }
    static jclinit_instance(): void {
        CssPropertyValueData.jv_instance = new CssPropertyValueData().jinit_CssPropertyValueData_0();
    }
    NAME: string | null = null;

    jfields_CssPropertyValueData(): void {
    this.NAME = "CSS_PROPERTY_VALUE";
    }
    

    static getInstance(): CssPropertyValueData | null {
        return CssPropertyValueData.instance;
    }
    

    jinit_CssPropertyValueData_0(): CssPropertyValueData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_CssPropertyValueData();
        return this;
    }
}

