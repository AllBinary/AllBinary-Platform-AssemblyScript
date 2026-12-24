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
// package org.allbinary.logic.io.path
// import org.allbinary.logic.io.file.FilePathData
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonSeps

@global export class AbPathData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.io.path.AbPathData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (AbPathData.jclinitDone) return;
        const jsaved = JThrowable.take(); AbPathData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        AbPathData.jclinitDone = true;
        AbPathData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: AbPathData | null = null;
    static get instance(): AbPathData | null {
        AbPathData.jclinit();
        return AbPathData.jv_instance;
    }
    static set instance(value: AbPathData | null) {
        AbPathData.jclinit();
        AbPathData.jv_instance = value;
    }
    static jclinit_instance(): void {
        AbPathData.jv_instance = new AbPathData().jinit_AbPathData_0();
    }
    EXTENSION_SEP: string | null = null;
    SEPARATORCHAR: u16 = 0;
    SEPARATOR: string | null = null;

    jfields_AbPathData(): void {
    this.EXTENSION_SEP = jnp<CommonSeps | null>(CommonSeps.getInstance()).PERIOD;
    this.SEPARATORCHAR = (<u16>0x2F);
    this.SEPARATOR = jnp<CommonSeps | null>(CommonSeps.getInstance()).FORWARD_SLASH;
    }
    

    static getInstance(): AbPathData | null {
        return AbPathData.instance;
    }
    

    jinit_AbPathData_0(): AbPathData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AbPathData();
        return this;
    }
}

