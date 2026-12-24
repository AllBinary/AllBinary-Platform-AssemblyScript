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

@global export class LogConfigTypesData extends JObject {

    jclassName(): string {
        return "org.allbinary.logic.communication.log.config.type.LogConfigTypesData";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LogConfigTypesData.jclinitDone) return;
        const jsaved = JThrowable.take(); LogConfigTypesData.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LogConfigTypesData.jclinitDone = true;
        LogConfigTypesData.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: LogConfigTypesData | null = null;
    static get instance(): LogConfigTypesData | null {
        LogConfigTypesData.jclinit();
        return LogConfigTypesData.jv_instance;
    }
    static set instance(value: LogConfigTypesData | null) {
        LogConfigTypesData.jclinit();
        LogConfigTypesData.jv_instance = value;
    }
    static jclinit_instance(): void {
        LogConfigTypesData.jv_instance = new LogConfigTypesData().jinit_LogConfigTypesData_0();
    }
    NAME: string | null = null;
    DESCRIPTION: string | null = null;

    jfields_LogConfigTypesData(): void {
    this.NAME = "LOG_CONFIG_TYPES_NAME";
    this.DESCRIPTION = "LOG_CONFIG_TYPES_DESCRIPTION";
    }

    jinit_LogConfigTypesData_0(): LogConfigTypesData {
        super.jinit_JObject_0();
        this.jfields_LogConfigTypesData();
        return this;
    }
    

    static getInstance(): LogConfigTypesData | null {
        return LogConfigTypesData.instance;
    }
}

