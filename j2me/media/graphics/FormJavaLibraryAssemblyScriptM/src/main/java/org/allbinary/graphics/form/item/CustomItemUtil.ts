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
// package org.allbinary.graphics.form.item

@global export class CustomItemUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.form.item.CustomItemUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CustomItemUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); CustomItemUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CustomItemUtil.jclinitDone = true;
        CustomItemUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: CustomItemUtil | null = null;
    static get instance(): CustomItemUtil | null {
        CustomItemUtil.jclinit();
        return CustomItemUtil.jv_instance;
    }
    static set instance(value: CustomItemUtil | null) {
        CustomItemUtil.jclinit();
        CustomItemUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        CustomItemUtil.jv_instance = new CustomItemUtil().jinit_CustomItemUtil_0();
    }
    CUSTOM_ITEM_ARRAY: StaticArray<ABCustomItem | null> | null = null;

    jfields_CustomItemUtil(): void {
    this.CUSTOM_ITEM_ARRAY = new StaticArray<ABCustomItem | null>(0);
    }

    jinit_CustomItemUtil_0(): CustomItemUtil {
        super.jinit_JObject_0();
        this.jfields_CustomItemUtil();
        return this;
    }
    

    static getInstance(): CustomItemUtil | null {
        return CustomItemUtil.instance;
    }
}

