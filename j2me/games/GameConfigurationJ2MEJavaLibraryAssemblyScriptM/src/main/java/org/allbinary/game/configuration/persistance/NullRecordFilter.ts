/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.game.configuration.persistance
// import javax.microedition.rms.RecordFilter

@global export class NullRecordFilter extends JObject implements RecordFilter {

    jclassName(): string {
        return "org.allbinary.game.configuration.persistance.NullRecordFilter";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullRecordFilter.jclinitDone) return;
        const jsaved = JThrowable.take(); NullRecordFilter.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullRecordFilter.jclinitDone = true;
        NullRecordFilter.jclinit_NULL_RECORD_FILTER(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_RECORD_FILTER: NullRecordFilter | null = null;
    static get NULL_RECORD_FILTER(): NullRecordFilter | null {
        NullRecordFilter.jclinit();
        return NullRecordFilter.jv_NULL_RECORD_FILTER;
    }
    static set NULL_RECORD_FILTER(value: NullRecordFilter | null) {
        NullRecordFilter.jclinit();
        NullRecordFilter.jv_NULL_RECORD_FILTER = value;
    }
    static jclinit_NULL_RECORD_FILTER(): void {
        NullRecordFilter.jv_NULL_RECORD_FILTER = new NullRecordFilter().jinit_NullRecordFilter_0();
    }

    jinit_NullRecordFilter_0(): NullRecordFilter {
        super.jinit_JObject_0();
        return this;
    }
    

    matches(candidate: StaticArray<i8> | null): bool {
        return true;
    }
}

