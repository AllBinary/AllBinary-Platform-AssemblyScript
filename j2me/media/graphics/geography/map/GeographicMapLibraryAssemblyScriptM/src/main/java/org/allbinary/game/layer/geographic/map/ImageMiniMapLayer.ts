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
// package org.allbinary.game.layer.geographic.map
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.NullImage
// import org.allbinary.graphics.Anchor
// import org.allbinary.image.PaintableToImageUtil
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.view.ViewPositionBase

@global export class ImageMiniMapLayer extends MiniMapLayer {

    jclassName(): string {
        return "org.allbinary.game.layer.geographic.map.ImageMiniMapLayer";
    }
    image: Image | null = null;
    anchor: i32 = 0;

    jfields_ImageMiniMapLayer(): void {
    this.image = NullImage.NULL_IMAGE;
    this.anchor = Anchor.TOP_LEFT;
    }
    

    jinit_ImageMiniMapLayer_2(geographicMapInterface: BasicGeographicMap | null, viewPosition: ViewPositionBase | null): ImageMiniMapLayer {
        if (JThrowable.pending !== null) return this;
        super.jinit_MiniMapLayer_2(geographicMapInterface, viewPosition);
        this.jfields_ImageMiniMapLayer();
        return this;
    }
    

    init(): void {
        if (JThrowable.pending !== null) return;
        let aWidth: i32 = this.allBinaryTiledLayer!.getWidth(); if (JThrowable.pending !== null) return;
        let aHeight: i32 = this.allBinaryTiledLayer!.getHeight(); if (JThrowable.pending !== null) return;
        { const jt = PaintableToImageUtil.getImage(this.allBinaryTiledLayer, aWidth, aHeight); if (JThrowable.pending !== null) return; this.image = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        graphics!.drawImage(this.image, this.x, this.y, this.anchor); if (JThrowable.pending !== null) return;
        this.paintDots(graphics); if (JThrowable.pending !== null) return;
    }
}

