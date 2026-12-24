/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.graphics.PointFactory
// import org.allbinary.graphics.Rectangle
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.graphics.form.FormTypeFactory
// import org.allbinary.graphics.form.MultipleScrollSelectionHorizontalForm
// import org.allbinary.graphics.form.ScrollSelectionForm
// import org.allbinary.input.motion.button.CommonButtons
// import org.allbinary.input.motion.button.TouchButtonLocationHelper

@global export class RTSScrollSelectionFormFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.RTSScrollSelectionFormFactory";
    }

    jinit_RTSScrollSelectionFormFactory_0(): RTSScrollSelectionFormFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance2(formLabel: string | null, items: StaticArray<ABCustomItem | null> | null): ScrollSelectionForm | null {
        if (JThrowable.pending !== null) return null;
        let basicColorFactory: BasicColorFactory | null = BasicColorFactory.getInstance(); if (JThrowable.pending !== null) return null;
        let touchButtonLocationHelper: TouchButtonLocationHelper | null = new TouchButtonLocationHelper().jinit_TouchButtonLocationHelper_0(); if (JThrowable.pending !== null) return null;
        let displayInfo: DisplayInfoSingleton | null = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return null;
        let menuX: i32 = jnp<CommonButtons | null>(CommonButtons.getInstance()).STANDARD_BUTTON_SIZE + touchButtonLocationHelper!.getColumnsRemainderHalf(); if (JThrowable.pending !== null) return null;
        let width: i32 = displayInfo!.getLastWidth() - (menuX * 2); if (JThrowable.pending !== null) return null;
        let menuRectangle: Rectangle | null = new Rectangle().jinit_Rectangle_3(jnp<PointFactory | null>(PointFactory.getInstance()).createXY(menuX, 16), width, jnp<CommonButtons | null>(CommonButtons.getInstance()).STANDARD_BUTTON_SIZE); if (JThrowable.pending !== null) return null;
        return MultipleScrollSelectionHorizontalForm.createForm_7(formLabel, items, menuRectangle, jnp<FormTypeFactory | null>(FormTypeFactory.getInstance()).HORIZONTAL_FORM, 0, basicColorFactory!.BLACK, basicColorFactory!.WHITE);
    }
}

