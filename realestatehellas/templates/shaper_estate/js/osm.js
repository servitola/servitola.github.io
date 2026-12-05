//===================================================================
// Leaflet.js 
// Init map and add markers
//===================================================================

(function ($) {
    $.fn.spleaflet = function (options) {

        //===================================================================
        // Init settings/options
        //===================================================================
        var options = $.extend({
            markers: [],
            token: '',
            view: '',
            map: 'map',
            zoom: 5,
            maxZoom: 50,
            openPopup: false,
            center: null,
            scrollWheelZoom: true,
            baseUrl: ''
        }, options);

        //===================================================================
        // Apply plugin functionality
        //===================================================================
        return this.each(function () {
            var markers = options.markers;
            var token = options.token;
            var view = options.view;
            var popup = options.popup;
            var map = options.map;
            var zoom = options.zoom;
            var maxZoom = options.maxZoom;
            var openPopup = options.openPopup;
            var zoomControl = options.scrollWheelZoom;
            var mymap;
            if (options.center == null) {
                if (markers.length) {
                    mymap = L.map(map, {
                        scrollWheelZoom: zoomControl
                    }).setView([markers[0].lat, markers[0].lon], zoom);
                } else {
                    mymap = L.map(map, {
                        scrollWheelZoom: zoomControl
                    }).setView(['39.752574', '-102.156781'], zoom);
                }
            } else {
                mymap = L.map(map, {
                    scrollWheelZoom: zoomControl
                }).setView([options.center.lat, options.center.lng], zoom);
            }

            L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: "Map data &copy; <a href=https://www.openstreetmap.org/'>OpenStreetMap</a> contributors, <a href='https://creativecommons.org/licenses/by-sa/2.0/'>CC-BY-SA</a>, ",
                maxZoom: Math.min(maxZoom, 19),
                id: 'mapbox/streets-v11',
                accessToken: token
            }).addTo(mymap);

            var LCG = L.markerClusterGroup({
                maxClusterRadius: 120, 
                iconCreateFunction: function (cluster) {
                    let childCount = cluster.getChildCount();
                    let className = ' marker-cluster-';
                    if (childCount <= 10) {
                        className += 'small';
                    } else if (childCount <= 50) {
                        className += 'medium';
                    } else {
                        className += 'large';
                    }
                    return new L.DivIcon({
                        html: '<div><span>' + childCount + '</span></div>',
                        className: 'marker-cluster' + className,
                        iconSize: new L.Point(40, 40)
                    });
                }
                    
            });
            
            for (let i = 0; i < markers.length; i++) {
                let markerImage = options.baseUrl + 'components/com_spproperty/assets/images/custom-marker-1.png';
                let divIcon;
                let marker;
                if (markers[i].price != '0' && markers[i].price) {
                    marker = L.marker([markers[i].lat, markers[i].lon], {
                        icon: new L.divIcon({
                            className: 'sp-marker-icon',
                            html: "<img src='" + markerImage + "' class='sp-marker-image'> <span class='marker-text'>" + markers[i].price + "</span>",
                            iconAnchor: new L.Point(25, 0)
                        })
                    });
                } else {
                    marker = L.marker([markers[i].lat, markers[i].lon], {
                        icon: new L.divIcon({
                            className: 'sp-marker-icon',
                            html: "<img src='" + markerImage + "' class='sp-marker-image'> <span class='marker-text'>"+markers[i].curr+"</span>",
                            iconAnchor: new L.Point(25, 0)
                        })
                    });
                }
                

                LCG.addLayer(marker);
                if (openPopup)
                    marker.bindPopup(markers[i].text).openPopup();
                else
                    marker.bindPopup(markers[i].text);
            }

            mymap.addLayer(LCG);
        });
    }
})(jQuery);