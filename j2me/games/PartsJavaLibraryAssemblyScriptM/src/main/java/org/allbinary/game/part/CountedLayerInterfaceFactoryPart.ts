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
// package org.allbinary.game.part
// import javax.microedition.lcdui.Font
// import javax.microedition.lcdui.Graphics
// import org.allbinary.animation.Animation
// import org.allbinary.animation.NullAnimationFactory
// import org.allbinary.game.layer.pickup.CountedPickedUpLayerInterfaceFactory
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.math.PrimitiveLongUtil
// import org.allbinary.util.ABHashtable

@global export class CountedLayerInterfaceFactoryPart extends JObject implements PartInterface, UpdateMyFontInterface, AnimationInterfaceCompositeInterface {

    jclassName(): string {
        return "org.allbinary.game.part.CountedLayerInterfaceFactoryPart";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CountedLayerInterfaceFactoryPart.jclinitDone) return;
        const jsaved = JThrowable.take(); CountedLayerInterfaceFactoryPart.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CountedLayerInterfaceFactoryPart.jclinitDone = true;
        CountedLayerInterfaceFactoryPart.jclinit_NULL_COUNTED_LAYER_INTERFACE_FACTORY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_COUNTED_LAYER_INTERFACE_FACTORY: CountedLayerInterfaceFactoryPart | null = null;
    static get NULL_COUNTED_LAYER_INTERFACE_FACTORY(): CountedLayerInterfaceFactoryPart | null {
        CountedLayerInterfaceFactoryPart.jclinit();
        return CountedLayerInterfaceFactoryPart.jv_NULL_COUNTED_LAYER_INTERFACE_FACTORY;
    }
    static set NULL_COUNTED_LAYER_INTERFACE_FACTORY(value: CountedLayerInterfaceFactoryPart | null) {
        CountedLayerInterfaceFactoryPart.jclinit();
        CountedLayerInterfaceFactoryPart.jv_NULL_COUNTED_LAYER_INTERFACE_FACTORY = value;
    }
    static jclinit_NULL_COUNTED_LAYER_INTERFACE_FACTORY(): void {
        CountedLayerInterfaceFactoryPart.jv_NULL_COUNTED_LAYER_INTERFACE_FACTORY = new CountedLayerInterfaceFactoryPart().jinit_CountedLayerInterfaceFactoryPart_2(0, CountedPickedUpLayerInterfaceFactory.NULL_COUNTED_PICKUP_LAYER_FACTORY);
    }
    updateMyFontProcessor: MyFontProcessor | null = null;
    myFontProcessor: MyFontProcessor | null = null;
    animationInterface: Animation | null = null;
    total: i32 = 0;
    totalString: StaticArray<u16> | null = null;
    xOffset: i32 = 0;
    countedPickedUpLayerInterfaceFactory: CountedPickedUpLayerInterfaceFactory | null = null;
    primitiveLongUtil: PrimitiveLongUtil | null = null;

    jfields_CountedLayerInterfaceFactoryPart(): void {
    this.updateMyFontProcessor = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    this.myFontProcessor = this.updateMyFontProcessor;
    this.animationInterface = jnp<NullAnimationFactory | null>(NullAnimationFactory.getFactoryInstance()).getInstance1(0);
    this.total = 0;
    this.totalString = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_CHAR_ARRAY;
    this.xOffset = 0;
    this.countedPickedUpLayerInterfaceFactory = CountedPickedUpLayerInterfaceFactory.NULL_COUNTED_PICKUP_LAYER_FACTORY;
    
    }
    

    jinit_CountedLayerInterfaceFactoryPart_2(total: i32, countedPickedUpLayerInterfaceFactory: CountedPickedUpLayerInterfaceFactory | null): CountedLayerInterfaceFactoryPart {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_CountedLayerInterfaceFactoryPart();
        { const jt = PrimitiveLongUtil.createPowerOfTen(1000); if (JThrowable.pending !== null) return this; this.primitiveLongUtil = jt; }; if (JThrowable.pending !== null) return this;
        this.init(total, countedPickedUpLayerInterfaceFactory); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        let font: Font | null = graphics!.getFont(); if (JThrowable.pending !== null) return;
        this.setXOffset(font!.charsWidth(this.totalString, 0, this.primitiveLongUtil!.getCurrentTotalDigits()) + (font!.getSize() >> 1)); if (JThrowable.pending !== null) return;
        { const jt = MyFontProcessor.getInstance(); if (JThrowable.pending !== null) return; this.myFontProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    init(total: i32, countedPickedUpLayerInterfaceFactory: CountedPickedUpLayerInterfaceFactory | null): void {
        if (JThrowable.pending !== null) return;
        this.setCountedPickedUpLayerInterfaceFactory(countedPickedUpLayerInterfaceFactory); if (JThrowable.pending !== null) return;
        this.total = total;
    }
    

    getInstance4(hashtable: ABHashtable | null, x: i32, y: i32, z: i32): AllBinaryLayer | null {
        if (JThrowable.pending !== null) return null;
        if (this.total > 0) {
            this.setTotal(this.total - 1); if (JThrowable.pending !== null) return null;
            return jnp(this.getCountedPickedUpLayerInterfaceFactory()).getNextInstance(hashtable, x, y, z);
        } else {
            { JThrowable.raise(new JException().jinit_JException_1("No more left. Could use a listener to automatically remove")); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    getTotal(): i32 {
        return this.total;
    }
    

    setTotal(total: i32): void {
        if (JThrowable.pending !== null) return;
        this.total = total;
        { const jt = this.primitiveLongUtil!.getCharArray(total); if (JThrowable.pending !== null) return; this.totalString = jt; }; if (JThrowable.pending !== null) return;
        this.myFontProcessor = this.updateMyFontProcessor;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        this.myFontProcessor!.process(graphics); if (JThrowable.pending !== null) return;
    }
    

    paintThreed(graphics: Graphics | null): void {
    }
    

    getAnimationInterface(): Animation | null {
        return this.animationInterface;
    }
    

    setAnimationInterface(animationInterface: Animation | null): void {
        if (JThrowable.pending !== null) return;
        this.animationInterface = animationInterface;
    }
    

    getXOffset(): i32 {
        return this.xOffset;
    }
    

    setXOffset(totalStringWidth: i32): void {
        if (JThrowable.pending !== null) return;
        this.xOffset = totalStringWidth;
    }
    

    getTotalString(): StaticArray<u16> | null {
        return this.totalString;
    }
    

    getCountedPickedUpLayerInterfaceFactory(): CountedPickedUpLayerInterfaceFactory | null {
        return this.countedPickedUpLayerInterfaceFactory;
    }
    

    setCountedPickedUpLayerInterfaceFactory(countedPickedUpLayerInterfaceFactory: CountedPickedUpLayerInterfaceFactory | null): void {
        if (JThrowable.pending !== null) return;
        this.countedPickedUpLayerInterfaceFactory = countedPickedUpLayerInterfaceFactory;
    }
}

