/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.layer.item
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Image
// import org.allbinary.graphics.form.item.ABCustomImageItem
// import org.allbinary.animation.Animation
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.layer.LayerInterfaceFactoryInterface

@global export class LayerInterfaceFactoryImageItem extends ABCustomImageItem {

    jclassName(): string {
        return "org.allbinary.game.layer.item.LayerInterfaceFactoryImageItem";
    }
    animationArray: StaticArray<Animation | null> | null = null;
    layerInterfaceFactoryInterface: LayerInterfaceFactoryInterface | null = null;

    jfields_LayerInterfaceFactoryImageItem(): void {
    
    
    }
    

    jinit_LayerInterfaceFactoryImageItem_7(label: string | null, img: Image | null, layout: i32, altText: string | null, basicColor: BasicColor | null, animationArray: StaticArray<Animation | null> | null, layerInterfaceFactoryInterface: LayerInterfaceFactoryInterface | null): LayerInterfaceFactoryImageItem {
        if (JThrowable.pending !== null) return this;
        super.jinit_ABCustomImageItem_6(label, img, layout, altText, basicColor, 0);
        this.jfields_LayerInterfaceFactoryImageItem();
        this.animationArray = animationArray;
        this.layerInterfaceFactoryInterface = layerInterfaceFactoryInterface;
        return this;
    }
    

    getLayerInterfaceFactoryInterface(): LayerInterfaceFactoryInterface | null {
        return this.layerInterfaceFactoryInterface;
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        super.paintXY(graphics, x, y); if (JThrowable.pending !== null) return;
        for (let index: i32 = this.animationArray!.length; --index >= 0; ) {
            jnp(JArrays.get(this.animationArray, index)).paintXY(graphics, x, y); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

