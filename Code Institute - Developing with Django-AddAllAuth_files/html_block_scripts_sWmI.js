// Script added from topic Playground - First Look component 6835c5c3bb83f13c758b28b8
function enablePgAnswer() {
    $("#pg-show-answer").click(function(){
        $("#pg-answer").toggle(1000);
        var buttonText = $("#pg-show-answer").text().trim();
        $("#pg-show-answer").text(buttonText === "Click to Reveal Answer" ? "Click to Hide Answer" : "Click to Reveal Answer");
    });
}
// Script added from topic Playground - Semantic Form component 6835c625bb83f13c758b2b0c
function enableResize() {
    let index = document.getElementById("playground1") ? '1' : '';
    window.addEventListener('resize', function () {
        let currHeight = document.getElementById("playground" + index).offsetHeight;
        document.getElementById("pgText" + index).style.height = currHeight > 500 ? "100%" : "500px";
    }, true);
    var pgButton = document.getElementById("pgButton" + index);
    if (!pgButton) return;
    pgButton.addEventListener("click", function () {
        let currWidth = document.getElementById("pgInstructions" + index).style.width;
        document.getElementById("pgInstructions" + index).style.width = currWidth == "45px" ? "27%" : "45px";
        document.getElementById("playground" + index).style.width = currWidth == "45px" ? "72%" : "95%";
        document.getElementById("pgText" + index).style.display = currWidth == "45px" ? "block" : "none";
        /* Changes chevron on button to point the other way, and adds padding to instructions in full screen */
        pgBtn = document.getElementById("collapseBtnPg" + index);
        if (pgBtn.classList.contains('fa-chevron-left')) {
            pgBtn.classList.remove("fa-chevron-left");
            pgBtn.classList.add("fa-chevron-right");
            document.getElementById("pgInstructions" + index).style.padding = "1rem 0 0 1rem";
        } else {
            pgBtn.classList.remove("fa-chevron-right");
            pgBtn.classList.add("fa-chevron-left");
            document.getElementById("pgInstructions" + index).style.padding = "0";
        }
    });
}
// Script added from topic Strategy Challenge component 6836e26abb83f13c758b3720
function enableChallengeAnswer(){
    // <![CDATA[
    $(document).ready(function() {
        $(".challenge-input").click(function() {
            if ($('#hint-radio').is(':checked')) {
                $("#hint").show();
                $("#challenge").hide();
            } else if ($('#challenge-radio').is(':checked')) {
                $("#hint").hide();
                $("#challenge").show();
            }
        });
    });
    // ]]>
}
// Script added from topic User Story Challenge component 6867b42c98d5105620f2c8f0
function enableAnswerToggle() {
    $('.accordion').on('click', function() {
        $(this).find('.content').slideToggle();
    });
}

function enableMathJaxDollar(){
    let elms = document.querySelectorAll('pre.pre-2022 code.snippet-2022');
    [...elms ].forEach(x => {
        let t = x.textContent;
        t = t.replaceAll('＄','$');
        x.textContent = t;
    });
}

function changeTextToRed() {
    let heading = document.getElementById("heading-2022");
    heading.style = "color: red; background-color: yellow";
    heading.innerText = "This heading is red";
}

