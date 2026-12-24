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
// package org.allbinary.data.tables
// import org.allbinary.string.CommonPhoneStrings

@global export class TableDataFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.data.tables.TableDataFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (TableDataFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); TableDataFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        TableDataFactory.jclinitDone = true;
        TableDataFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: TableDataFactory | null = null;
    static get instance(): TableDataFactory | null {
        TableDataFactory.jclinit();
        return TableDataFactory.jv_instance;
    }
    static set instance(value: TableDataFactory | null) {
        TableDataFactory.jclinit();
        TableDataFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        TableDataFactory.jv_instance = new TableDataFactory().jinit_TableDataFactory_0();
    }
    INTEGER_MAX_VALUE_STRING: string | null = null;
    ZERO_STRING: string | null = null;

    jfields_TableDataFactory(): void {
    this.INTEGER_MAX_VALUE_STRING = JInteger.toString1(JInteger.MAX_VALUE);
    this.ZERO_STRING = jnp<CommonPhoneStrings | null>(CommonPhoneStrings.getInstance()).ZERO;
    }

    jinit_TableDataFactory_0(): TableDataFactory {
        super.jinit_JObject_0();
        this.jfields_TableDataFactory();
        return this;
    }
    

    static getInstance(): TableDataFactory | null {
        return TableDataFactory.instance;
    }
}

