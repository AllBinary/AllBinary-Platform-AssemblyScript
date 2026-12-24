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
// package org.allbinary.logic.communication.log.config.type

@global export class LogConfigTypeData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.log.config.type.LogConfigTypeData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LogConfigTypeData.jclinitDone) return;
        const jsaved = JThrowable.take(); LogConfigTypeData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LogConfigTypeData.jclinitDone = true;
        LogConfigTypeData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LogConfigTypeData | null = null;
    static get instance(): LogConfigTypeData | null {
        LogConfigTypeData.jclinit();
        return LogConfigTypeData.jv_instance;
    }
    static set instance(value: LogConfigTypeData | null) {
        LogConfigTypeData.jclinit();
        LogConfigTypeData.jv_instance = value;
    }
    static jclinit_instance(): void {
        LogConfigTypeData.jv_instance = new LogConfigTypeData().jinit_LogConfigTypeData_0();
    }
    NAME: string | null = null;
    DESCRIPTION: string | null = null;

    jfields_LogConfigTypeData(): void {
    this.NAME = "LOG_CONFIG_TYPE_NAME";
    this.DESCRIPTION = "LOG_CONFIG_TYPE_DESCRIPTION";
    }
    

    static getInstance(): LogConfigTypeData | null {
        return LogConfigTypeData.instance;
    }
    

    jinit_LogConfigTypeData_0(): LogConfigTypeData {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LogConfigTypeData();
        return this;
    }
}

