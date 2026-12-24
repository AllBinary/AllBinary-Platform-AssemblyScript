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
// package org.allbinary.logic.visual.dhtml.style.css.property.font

@global export class FontFamilyData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.visual.dhtml.style.css.property.font.FontFamilyData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FontFamilyData.jclinitDone) return;
        const jsaved = JThrowable.take(); FontFamilyData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FontFamilyData.jclinitDone = true;
        FontFamilyData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: FontFamilyData | null = null;
    static get instance(): FontFamilyData | null {
        FontFamilyData.jclinit();
        return FontFamilyData.jv_instance;
    }
    static set instance(value: FontFamilyData | null) {
        FontFamilyData.jclinit();
        FontFamilyData.jv_instance = value;
    }
    static jclinit_instance(): void {
        FontFamilyData.jv_instance = new FontFamilyData().jinit_FontFamilyData_0();
    }
    NAME: string | null = null;
    VALUE: string | null = null;

    jfields_FontFamilyData(): void {
    this.NAME = "FONT_FAMILY_NAME";
    this.VALUE = "font-family";
    }
    

    static getInstance(): FontFamilyData | null {
        return FontFamilyData.instance;
    }
    

    jinit_FontFamilyData_0(): FontFamilyData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_FontFamilyData();
        return this;
    }
}

