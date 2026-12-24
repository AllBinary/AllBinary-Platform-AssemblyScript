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
// package org.allbinary.image.opengles
// import javax.microedition.lcdui.Image
// import org.allbinary.platform.graphics.PlatformBitmapBaseFactory
// import org.allbinary.platform.opengles.PlatformTextureBaseFactory

@global export class OpenGLESGL11ExtImageFactory extends OpenGLImageFactory {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLESGL11ExtImageFactory";
    }

    jinit_OpenGLESGL11ExtImageFactory_0(): OpenGLESGL11ExtImageFactory {
        super.jinit_OpenGLImageFactory_0();
        return this;
    }
    

    getInstance3(image: Image | null, bitmapFactory: PlatformBitmapBaseFactory | null, textureFactory: PlatformTextureBaseFactory | null): Image | null {
        if (JThrowable.pending !== null) return null;
        return new OpenGLESGL11ExtImage().jinit_OpenGLESGL11ExtImage_3(image, bitmapFactory, textureFactory);
    }
}

