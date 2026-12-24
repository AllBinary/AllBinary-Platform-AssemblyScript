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
// package org.allbinary.game.displayable.canvas
// import org.allbinary.graphics.form.ItemPaintable
// import org.allbinary.graphics.form.ItemPaintableFactory
// import org.allbinary.graphics.form.PaintableForm
// import org.allbinary.graphics.form.ScrollCurrentSelectionForm

@global export class PreGameLockableFormPaintableFactory extends ItemPaintableFactory {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.PreGameLockableFormPaintableFactory";
    }
    lockedIndex: i32 = 0;

    jfields_PreGameLockableFormPaintableFactory(): void {
    
    }
    

    jinit_PreGameLockableFormPaintableFactory_1(lockedIndex: i32): PreGameLockableFormPaintableFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_ItemPaintableFactory_0();
        this.jfields_PreGameLockableFormPaintableFactory();
        this.lockedIndex = lockedIndex;
        return this;
    }
    

    getInstanceItemPaintable(paintableForm: PaintableForm | null): ItemPaintable | null {
        if (JThrowable.pending !== null) return null;
        return new PreGameLockablePaintable().jinit_PreGameLockablePaintable_2(changetype<ScrollCurrentSelectionForm | null>(paintableForm), this.lockedIndex);
    }
}

