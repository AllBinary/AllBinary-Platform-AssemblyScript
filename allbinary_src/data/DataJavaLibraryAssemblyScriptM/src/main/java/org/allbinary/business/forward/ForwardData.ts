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
// package org.allbinary.business.forward

@global export class ForwardData extends JObject {

    jclassName(): string {
        return "org.allbinary.business.forward.ForwardData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ForwardData.jclinitDone) return;
        ForwardData.jclinitDone = true;
        ForwardData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ForwardData | null = null;
    static get instance(): ForwardData | null {
        ForwardData.jclinit();
        return ForwardData.jv_instance;
    }
    static set instance(value: ForwardData | null) {
        ForwardData.jclinit();
        ForwardData.jv_instance = value;
    }
    static jclinit_instance(): void {
        ForwardData.jv_instance = new ForwardData().jinit_ForwardData_0();
    }
    PAGE: string | null = null;
    NAME: string | null = null;
    VALUE: string | null = null;

    jfields_ForwardData(): void {
    this.PAGE = "FORWARD_PAGE";
    this.NAME = "FORWARD_NAME";
    this.VALUE = "FORWARD_VALUE";
    }
    

    jinit_ForwardData_0(): ForwardData {
        super.jinit_JObject_0();
        this.jfields_ForwardData();
        return this;
    }
    

    static getInstance(): ForwardData | null {
        return ForwardData.instance;
    }
}

