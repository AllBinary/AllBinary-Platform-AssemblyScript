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
// package org.allbinary.game.layer.unit
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.LcduiImageItem
// import org.allbinary.game.layer.RTSGameStrings
// import org.allbinary.game.layer.item.LayerInterfaceFactoryImageItem
// import org.allbinary.game.layer.item.RTSLayerTextAnimation
// import org.allbinary.game.layer.resources.BasicGameResources
// import org.allbinary.game.layer.waypoint.FlagGameResources
// import org.allbinary.graphics.form.item.ABCustomItem
// import org.allbinary.image.GameFeatureImageCacheFactory
// import org.allbinary.string.CommonSeps
// import org.allbinary.animation.Animation
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.form.item.CustomItemUtil
// import org.allbinary.graphics.form.item.ItemArraySingletonFactoryInterface
// import org.allbinary.image.ImageCache
// import org.allbinary.layer.LayerInterfaceFactoryInterface

@global export class UnitItemArrayFactory extends JObject implements ItemArraySingletonFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.UnitItemArrayFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UnitItemArrayFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); UnitItemArrayFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UnitItemArrayFactory.jclinitDone = true;
        UnitItemArrayFactory.jclinit_ITEMS(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_ITEMS: StaticArray<ABCustomItem | null> | null = null;
    static get ITEMS(): StaticArray<ABCustomItem | null> | null {
        UnitItemArrayFactory.jclinit();
        return UnitItemArrayFactory.jv_ITEMS;
    }
    static set ITEMS(value: StaticArray<ABCustomItem | null> | null) {
        UnitItemArrayFactory.jclinit();
        UnitItemArrayFactory.jv_ITEMS = value;
    }
    static jclinit_ITEMS(): void {
        UnitItemArrayFactory.jv_ITEMS = jnp<CustomItemUtil | null>(CustomItemUtil.getInstance()).CUSTOM_ITEM_ARRAY;
    }
    commonSeps: CommonSeps | null = null;
    basicColor: BasicColor | null = null;
    resources: StaticArray<BasicGameResources | null> | null = null;

    jfields_UnitItemArrayFactory(): void {
    this.commonSeps = CommonSeps.getInstance();
    this.basicColor = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE;
    
    }
    

    jinit_UnitItemArrayFactory_1(resources: StaticArray<BasicGameResources | null> | null): UnitItemArrayFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_UnitItemArrayFactory();
        this.resources = resources;
        return this;
    }
    

    createFlagItem(flagResources: FlagGameResources | null, layerInterfaceFactoryInterface: LayerInterfaceFactoryInterface | null): ABCustomItem | null {
        if (JThrowable.pending !== null) return null;
        let name: string | null = flagResources!.NAME;
        let index: i32 = JString.indexOf1(name, this.commonSeps!.SPACE); if (JThrowable.pending !== null) return null;
        if (index >= 0) {
            { const jt = JString.substring1(name, index); if (JThrowable.pending !== null) return null; name = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return this.createNamedFlagItem(flagResources, name, layerInterfaceFactoryInterface);
    }
    

    createNamedFlagItem(flagResources: FlagGameResources | null, name: string | null, layerInterfaceFactoryInterface: LayerInterfaceFactoryInterface | null): ABCustomItem | null {
        if (JThrowable.pending !== null) return null;
        let IMAGE_CACHE: ImageCache | null = GameFeatureImageCacheFactory.getInstance(); if (JThrowable.pending !== null) return null;
        let image: Image | null = IMAGE_CACHE!.getWithKey(flagResources!.RESOURCE_ICON); if (JThrowable.pending !== null) return null;
        let item: ABCustomItem | null = new LayerInterfaceFactoryImageItem().jinit_LayerInterfaceFactoryImageItem_7(name, image, LcduiImageItem.LAYOUT_DEFAULT, flagResources!.NAME, this.basicColor, StaticArray.fromArray<Animation | null>([new RTSLayerTextAnimation().jinit_RTSLayerTextAnimation_2(jnp<RTSGameStrings | null>(RTSGameStrings.getInstance()).DRAGGABLE, image)]), layerInterfaceFactoryInterface); if (JThrowable.pending !== null) return null;
        return item;
    }
    

    getItems(): StaticArray<ABCustomItem | null> | null {
        return UnitItemArrayFactory.ITEMS;
    }
    

    getResources(): StaticArray<BasicGameResources | null> | null {
        return this.resources;
    }
    

    indexOf(basicGameResources: BasicGameResources | null): i32 {
        if (JThrowable.pending !== null) return 0;
        for (let index: i32 = this.resources!.length - 1; index >= 0; index--) {
            if (JArrays.get(this.resources, index) == basicGameResources) { if (JThrowable.pending !== null) return 0;
                return index;
            } if (JThrowable.pending !== null) return 0;
        } if (JThrowable.pending !== null) return 0;
        return -1;
    }
}

