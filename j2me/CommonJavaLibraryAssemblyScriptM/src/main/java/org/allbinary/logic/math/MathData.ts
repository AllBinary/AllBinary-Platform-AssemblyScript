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
// package org.allbinary.logic.math
// import org.allbinary.string.CommonPhoneStrings
// import org.allbinary.string.CommonSeps

@global export class MathData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.math.MathData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (MathData.jclinitDone) return;
        const jsaved = JThrowable.take(); MathData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        MathData.jclinitDone = true;
        MathData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: MathData | null = null;
    static get instance(): MathData | null {
        MathData.jclinit();
        return MathData.jv_instance;
    }
    static set instance(value: MathData | null) {
        MathData.jclinit();
        MathData.jv_instance = value;
    }
    static jclinit_instance(): void {
        MathData.jv_instance = new MathData().jinit_MathData_0();
    }
    EQUALS: string | null = null;
    PLUS: string | null = null;
    GREATER_THAN: string | null = null;
    MINUS: string | null = null;
    DIVIDE: string | null = null;
    MULTIPLY: string | null = null;

    jfields_MathData(): void {
    
    this.PLUS = "+";
    this.GREATER_THAN = ">";
    
    
    
    }
    

    static getInstance(): MathData | null {
        return MathData.instance;
    }
    

    jinit_MathData_0(): MathData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_MathData();
        let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return this;
        this.EQUALS = commonSeps!.EQUALS;
        this.MINUS = commonSeps!.DASH;
        this.DIVIDE = commonSeps!.FORWARD_SLASH;
        { const jt = jnp<CommonPhoneStrings | null>(CommonPhoneStrings.getInstance()).STAR; if (JThrowable.pending !== null) return this; this.MULTIPLY = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
}

