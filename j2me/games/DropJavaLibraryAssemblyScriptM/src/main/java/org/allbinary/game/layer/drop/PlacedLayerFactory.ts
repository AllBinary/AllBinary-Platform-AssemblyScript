// Generated Code Do Not Modify
// package org.allbinary.game.layer.drop
// import org.allbinary.layer.AllBinaryLayerFactoryInterface
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListUtil

@global export class PlacedLayerFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.drop.PlacedLayerFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PlacedLayerFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); PlacedLayerFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PlacedLayerFactory.jclinitDone = true;
        PlacedLayerFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PlacedLayerFactory | null = null;
    static get instance(): PlacedLayerFactory | null {
        PlacedLayerFactory.jclinit();
        return PlacedLayerFactory.jv_instance;
    }
    static set instance(value: PlacedLayerFactory | null) {
        PlacedLayerFactory.jclinit();
        PlacedLayerFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        PlacedLayerFactory.jv_instance = new PlacedLayerFactory().jinit_PlacedLayerFactory_0();
    }
    list: BasicArrayList | null = null;
    basicArrayListUtil: BasicArrayListUtil | null = null;

    jfields_PlacedLayerFactory(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.basicArrayListUtil = BasicArrayListUtil.getInstance();
    }
    

    jinit_PlacedLayerFactory_0(): PlacedLayerFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_PlacedLayerFactory();
        return this;
    }
    

    clear(): void {
        if (JThrowable.pending !== null) return;
        this.list!.clear(); if (JThrowable.pending !== null) return;
    }
    

    static getInstance(): PlacedLayerFactory | null {
        return PlacedLayerFactory.instance;
    }
    

    getSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.list!.size();
    }
    

    getRandomInstance(): AllBinaryLayerFactoryInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<AllBinaryLayerFactoryInterface | null>(this.basicArrayListUtil!.getRandom(this.list));
    }
    

    add(layerInterfaceFactoryInterface: AllBinaryLayerFactoryInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.list!.add(layerInterfaceFactoryInterface); if (JThrowable.pending !== null) return;
    }
}

