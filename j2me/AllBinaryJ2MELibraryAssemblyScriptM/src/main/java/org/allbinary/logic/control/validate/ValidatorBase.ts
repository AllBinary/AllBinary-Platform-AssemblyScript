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
// package org.allbinary.logic.control.validate
// import org.allbinary.logic.StdUtil
// import org.allbinary.logic.java.bool.BooleanFactory
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListUtil
// import org.allbinary.util.ABHashtable

@global export class ValidatorBase extends JObject implements ValidatorBaseInterface {

    jclassName(): string {
        return "org.allbinary.logic.control.validate.ValidatorBase";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ValidatorBase.jclinitDone) return;
        const jsaved = JThrowable.take(); ValidatorBase.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ValidatorBase.jclinitDone = true;
        ValidatorBase.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ValidatorBase | null = null;
    static get instance(): ValidatorBase | null {
        ValidatorBase.jclinit();
        return ValidatorBase.jv_instance;
    }
    static set instance(value: ValidatorBase | null) {
        ValidatorBase.jclinit();
        ValidatorBase.jv_instance = value;
    }
    static jclinit_instance(): void {
        ValidatorBase.jv_instance = new ValidatorBase().jinit_ValidatorBase_0();
    }
    

    static getInstance(): ValidatorBase | null {
        return ValidatorBase.instance;
    }
    

    jinit_ValidatorBase_0(): ValidatorBase {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    isValid(): JBoolean | null {
        if (JThrowable.pending !== null) return null;
        return jnp<BooleanFactory | null>(BooleanFactory.getInstance()).TRUE;
    }
    

    validationInfo(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    toHashtable(): ABHashtable | null {
        if (JThrowable.pending !== null) return null;
        return jnp<StdUtil | null>(StdUtil.getInstance()).NULL_TABLE;
    }
    

    toList(): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        return jnp<BasicArrayListUtil | null>(BasicArrayListUtil.getInstance()).getImmutableInstance();
    }
}

