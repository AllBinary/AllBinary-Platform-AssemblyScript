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
// package org.allbinary.graphics.form

@global export class ItemPaintableFactory extends ItemPaintable {

    jclassName(): string {
        return "org.allbinary.graphics.form.ItemPaintableFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ItemPaintableFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ItemPaintableFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ItemPaintableFactory.jclinitDone = true;
        ItemPaintableFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ItemPaintableFactory | null = null;
    static get instance(): ItemPaintableFactory | null {
        ItemPaintableFactory.jclinit();
        return ItemPaintableFactory.jv_instance;
    }
    static set instance(value: ItemPaintableFactory | null) {
        ItemPaintableFactory.jclinit();
        ItemPaintableFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        ItemPaintableFactory.jv_instance = new ItemPaintableFactory().jinit_ItemPaintableFactory_0();
    }

    jinit_ItemPaintableFactory_0(): ItemPaintableFactory {
        super.jinit_ItemPaintable_0();
        return this;
    }
    

    static getInstance(): ItemPaintableFactory | null {
        return ItemPaintableFactory.instance;
    }
    

    getInstanceItemPaintable(paintableForm: PaintableForm | null): ItemPaintable | null {
        return ItemPaintableFactory.instance;
    }
}

