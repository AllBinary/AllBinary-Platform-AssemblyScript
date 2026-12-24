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
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.form.FormTypeFactory
// import org.allbinary.graphics.form.ItemPaintableFactory
// import org.allbinary.graphics.form.ScrollCurrentSelectionForm

@global export class PreGameScrollSelectionForm extends ScrollCurrentSelectionForm {

    jclassName(): string {
        return "org.allbinary.game.displayable.canvas.PreGameScrollSelectionForm";
    }
    

    jinit_PreGameScrollSelectionForm_5(title: string | null, items: StaticArray<ABCustomItem | null> | null, formPaintableFactory: ItemPaintableFactory | null, backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): PreGameScrollSelectionForm {
        if (JThrowable.pending !== null) return this;
        super.jinit_ScrollCurrentSelectionForm_8(title, items, formPaintableFactory, 0, 3, false, backgroundBasicColor, foregroundBasicColor);
        return this;
    }
    

    init_1(rectangle: Rectangle | null): void {
        if (JThrowable.pending !== null) return;
        super.init(rectangle, jnp<FormTypeFactory | null>(FormTypeFactory.getInstance()).TEMP_HORIZONTAL_FORM); if (JThrowable.pending !== null) return;
    }
}

