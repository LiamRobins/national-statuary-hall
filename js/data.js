// National Statuary Hall Collection — data for all 100 statues.
//
// Category codes:
//   activist  — Activists and educators
//   indian    — American Indians
//   artist    — Artists and entertainers
//   business  — Businessmen
//   religious — Missionaries and religious leaders
//   political — Political and military leaders
//   scientist — Scientists, doctors, inventors, aviators, and astronauts
//
// `mapCategories` overrides `categories` for map coloring only. Currently used only
// for Martha Hughes Cannon (3 categories → 2 for map; Scientist dropped per spec).

window.CATEGORIES = {
  activist:  { label: "Activists and educators",                                          color: "#E15759" },
  indian:    { label: "American Indians",                                                 color: "#B07AA1" },
  artist:    { label: "Artists and entertainers",                                         color: "#F28E2B" },
  business:  { label: "Businessmen",                                                      color: "#76B7B2" },
  religious: { label: "Missionaries and religious leaders",                               color: "#9C755F" },
  political: { label: "Political and military leaders",                                   color: "#4E79A7" },
  scientist: { label: "Scientists, doctors, inventors, aviators, and astronauts",         color: "#59A14F" }
};

window.STATUES = [
  // Alabama
  { state: "AL", stateName: "Alabama", name: "Helen Keller", birthYear: 1880, categories: ["activist"], president: false, confederate: false, wikiSlug: "Helen_Keller", notes: "Deafblind disability/suffrage activist and prolific author." },
  { state: "AL", stateName: "Alabama", name: "Joseph Wheeler", birthYear: 1836, categories: ["political"], president: false, confederate: true, wikiSlug: "Joseph_Wheeler", notes: "Confederate cavalry general; later US Army general and congressman." },

  // Alaska
  { state: "AK", stateName: "Alaska", name: "Bob Bartlett", birthYear: 1904, categories: ["political"], president: false, confederate: false, wikiSlug: "Bob_Bartlett", notes: "US Senator." },
  { state: "AK", stateName: "Alaska", name: "Ernest Gruening", birthYear: 1887, categories: ["political"], president: false, confederate: false, wikiSlug: "Ernest_Gruening", notes: "US Senator and Territorial Governor." },

  // Arizona
  { state: "AZ", stateName: "Arizona", name: "Barry Goldwater", birthYear: 1909, categories: ["political"], president: false, confederate: false, wikiSlug: "Barry_Goldwater", notes: "US Senator; 1964 presidential nominee; Air Force Reserve Major General." },
  { state: "AZ", stateName: "Arizona", name: "Eusebio Kino", birthYear: 1645, categories: ["religious","scientist"], president: false, confederate: false, wikiSlug: "Eusebio_Kino", notes: "Jesuit missionary; also cartographer and astronomer." },

  // Arkansas
  { state: "AR", stateName: "Arkansas", name: "Johnny Cash", birthYear: 1932, categories: ["artist"], president: false, confederate: false, wikiSlug: "Johnny_Cash", notes: "Singer-songwriter." },
  { state: "AR", stateName: "Arkansas", name: "Daisy Bates", birthYear: 1914, categories: ["activist"], president: false, confederate: false, wikiSlug: "Daisy_Bates_(activist)", notes: "Civil rights leader and newspaper publisher." },

  // California
  { state: "CA", stateName: "California", name: "Ronald Reagan", birthYear: 1911, categories: ["political","artist"], president: true, confederate: false, wikiSlug: "Ronald_Reagan", notes: "40th US President; also film actor." },
  { state: "CA", stateName: "California", name: "Junípero Serra", birthYear: 1713, categories: ["religious"], president: false, confederate: false, wikiSlug: "Junípero_Serra", notes: "Franciscan founder of California missions." },

  // Colorado
  { state: "CO", stateName: "Colorado", name: "Florence R. Sabin", birthYear: 1871, categories: ["scientist","activist"], president: false, confederate: false, wikiSlug: "Florence_R._Sabin", notes: "Medical researcher; first woman full professor at Johns Hopkins." },
  { state: "CO", stateName: "Colorado", name: "Jack Swigert", birthYear: 1931, categories: ["scientist"], president: false, confederate: false, wikiSlug: "Jack_Swigert", notes: "Apollo 13 astronaut." },

  // Connecticut
  { state: "CT", stateName: "Connecticut", name: "Roger Sherman", birthYear: 1721, categories: ["political"], president: false, confederate: false, wikiSlug: "Roger_Sherman", notes: "Founding Father; only person to sign all four founding documents." },
  { state: "CT", stateName: "Connecticut", name: "Jonathan Trumbull", birthYear: 1710, categories: ["political","business"], president: false, confederate: false, wikiSlug: "Jonathan_Trumbull", notes: "Colonial governor of CT during Revolution; also merchant." },

  // Delaware
  { state: "DE", stateName: "Delaware", name: "John M. Clayton", birthYear: 1796, categories: ["political"], president: false, confederate: false, wikiSlug: "John_M._Clayton", notes: "US Senator; Secretary of State." },
  { state: "DE", stateName: "Delaware", name: "Caesar Rodney", birthYear: 1728, categories: ["political"], president: false, confederate: false, wikiSlug: "Caesar_Rodney", notes: "Declaration of Independence signer." },

  // Florida
  { state: "FL", stateName: "Florida", name: "John Gorrie", birthYear: 1803, categories: ["scientist"], president: false, confederate: false, wikiSlug: "John_Gorrie", notes: "Physician; invented mechanical refrigeration." },
  { state: "FL", stateName: "Florida", name: "Mary McLeod Bethune", birthYear: 1875, categories: ["activist"], president: false, confederate: false, wikiSlug: "Mary_McLeod_Bethune", notes: "Founder of Bethune-Cookman; civil rights leader." },

  // Georgia
  { state: "GA", stateName: "Georgia", name: "Crawford Long", birthYear: 1815, categories: ["scientist"], president: false, confederate: false, wikiSlug: "Crawford_Long", notes: "First to use ether as a surgical anesthetic." },
  { state: "GA", stateName: "Georgia", name: "Alexander H. Stephens", birthYear: 1812, categories: ["political"], president: false, confederate: true, wikiSlug: "Alexander_H._Stephens", notes: "Vice President of the Confederate States of America." },

  // Hawaii
  { state: "HI", stateName: "Hawaii", name: "Father Damien", birthYear: 1840, categories: ["religious"], president: false, confederate: false, wikiSlug: "Father_Damien", notes: "Belgian priest who served lepers on Molokai." },
  { state: "HI", stateName: "Hawaii", name: "Kamehameha I", birthYear: 1758, categories: ["political"], president: false, confederate: false, wikiSlug: "Kamehameha_I", notes: "Founder and first ruler of the Kingdom of Hawaii." },

  // Idaho
  { state: "ID", stateName: "Idaho", name: "William Borah", birthYear: 1865, categories: ["political"], president: false, confederate: false, wikiSlug: "William_Borah", notes: "US Senator." },
  { state: "ID", stateName: "Idaho", name: "George L. Shoup", birthYear: 1836, categories: ["political","business"], president: false, confederate: false, wikiSlug: "George_L._Shoup", notes: "First state governor of Idaho; mining entrepreneur." },

  // Illinois
  { state: "IL", stateName: "Illinois", name: "James Shields", birthYear: 1806, categories: ["political"], president: false, confederate: false, wikiSlug: "James_Shields_(politician,_born_1806)", notes: "US Senator for IL, MN, MO (only person to serve three states); Union general." },
  { state: "IL", stateName: "Illinois", name: "Frances Willard", birthYear: 1839, categories: ["activist"], president: false, confederate: false, wikiSlug: "Frances_Willard", notes: "WCTU president; suffragist; educator." },

  // Indiana
  { state: "IN", stateName: "Indiana", name: "Oliver P. Morton", birthYear: 1823, categories: ["political"], president: false, confederate: false, wikiSlug: "Oliver_P._Morton", notes: "Civil War-era governor of Indiana; US Senator." },
  { state: "IN", stateName: "Indiana", name: "Lew Wallace", birthYear: 1827, categories: ["political","artist"], president: false, confederate: false, wikiSlug: "Lew_Wallace", notes: "Union general; governor of NM Territory; author of Ben-Hur." },

  // Iowa
  { state: "IA", stateName: "Iowa", name: "Norman Borlaug", birthYear: 1914, categories: ["scientist"], president: false, confederate: false, wikiSlug: "Norman_Borlaug", notes: "Green Revolution agronomist; Nobel Peace Prize." },
  { state: "IA", stateName: "Iowa", name: "Samuel J. Kirkwood", birthYear: 1813, categories: ["political"], president: false, confederate: false, wikiSlug: "Samuel_J._Kirkwood", notes: "Civil War-era governor of Iowa; US Senator; Secretary of the Interior." },

  // Kansas
  { state: "KS", stateName: "Kansas", name: "Dwight D. Eisenhower", birthYear: 1890, categories: ["political"], president: true, confederate: false, wikiSlug: "Dwight_D._Eisenhower", notes: "34th US President; General of the Army." },
  { state: "KS", stateName: "Kansas", name: "Amelia Earhart", birthYear: 1897, categories: ["scientist"], president: false, confederate: false, wikiSlug: "Amelia_Earhart", notes: "Pioneering aviator." },

  // Kentucky
  { state: "KY", stateName: "Kentucky", name: "Henry Clay", birthYear: 1777, categories: ["political"], president: false, confederate: false, wikiSlug: "Henry_Clay", notes: "Speaker of the House; US Senator; Secretary of State." },
  { state: "KY", stateName: "Kentucky", name: "Ephraim McDowell", birthYear: 1771, categories: ["scientist"], president: false, confederate: false, wikiSlug: "Ephraim_McDowell", notes: "Surgeon; performed first successful abdominal surgery." },

  // Louisiana
  { state: "LA", stateName: "Louisiana", name: "Huey Long", birthYear: 1893, categories: ["political"], president: false, confederate: false, wikiSlug: "Huey_Long", notes: "Governor of LA; US Senator." },
  { state: "LA", stateName: "Louisiana", name: "Edward Douglass White", birthYear: 1845, categories: ["political"], president: false, confederate: true, wikiSlug: "Edward_Douglass_White", notes: "US Chief Justice; enlisted in CSA at age 16, captured and paroled." },

  // Maine
  { state: "ME", stateName: "Maine", name: "Hannibal Hamlin", birthYear: 1809, categories: ["political"], president: false, confederate: false, wikiSlug: "Hannibal_Hamlin", notes: "Vice President under Lincoln; US Senator." },
  { state: "ME", stateName: "Maine", name: "William King", birthYear: 1768, categories: ["political","business"], president: false, confederate: false, wikiSlug: "William_King_(Maine_politician)", notes: "First governor of Maine; shipping merchant." },

  // Maryland
  { state: "MD", stateName: "Maryland", name: "Charles Carroll of Carrollton", birthYear: 1737, categories: ["political","business"], president: false, confederate: false, wikiSlug: "Charles_Carroll_of_Carrollton", notes: "Declaration of Independence signer; one of wealthiest men in the colonies." },
  { state: "MD", stateName: "Maryland", name: "John Hanson", birthYear: 1721, categories: ["political"], president: false, confederate: false, wikiSlug: "John_Hanson", notes: "President of the Continental Congress under the Articles." },

  // Massachusetts
  { state: "MA", stateName: "Massachusetts", name: "Samuel Adams", birthYear: 1722, categories: ["political"], president: false, confederate: false, wikiSlug: "Samuel_Adams", notes: "Founding Father; governor of Massachusetts." },
  { state: "MA", stateName: "Massachusetts", name: "John Winthrop", birthYear: 1588, categories: ["political","religious"], president: false, confederate: false, wikiSlug: "John_Winthrop", notes: "Founding governor of Massachusetts Bay Colony; Puritan leader." },

  // Michigan
  { state: "MI", stateName: "Michigan", name: "Lewis Cass", birthYear: 1782, categories: ["political"], president: false, confederate: false, wikiSlug: "Lewis_Cass", notes: "US Senator; Sec of State; Sec of War; 1848 presidential nominee; general." },
  { state: "MI", stateName: "Michigan", name: "Gerald Ford", birthYear: 1913, categories: ["political"], president: true, confederate: false, wikiSlug: "Gerald_Ford", notes: "38th US President." },

  // Minnesota
  { state: "MN", stateName: "Minnesota", name: "Henry Mower Rice", birthYear: 1816, categories: ["political","business"], president: false, confederate: false, wikiSlug: "Henry_Mower_Rice", notes: "US Senator; fur trader." },
  { state: "MN", stateName: "Minnesota", name: "Maria Sanford", birthYear: 1836, categories: ["activist"], president: false, confederate: false, wikiSlug: "Maria_Sanford", notes: "Pioneering female college professor." },

  // Mississippi
  { state: "MS", stateName: "Mississippi", name: "Jefferson Davis", birthYear: 1808, categories: ["political"], president: false, confederate: true, wikiSlug: "Jefferson_Davis", notes: "President of the Confederate States of America; US Senator; Sec of War." },
  { state: "MS", stateName: "Mississippi", name: "James Z. George", birthYear: 1826, categories: ["political"], president: false, confederate: true, wikiSlug: "James_Z._George", notes: "Confederate brigadier general; later US Senator." },

  // Missouri
  { state: "MO", stateName: "Missouri", name: "Harry S. Truman", birthYear: 1884, categories: ["political"], president: true, confederate: false, wikiSlug: "Harry_S._Truman", notes: "33rd US President." },
  { state: "MO", stateName: "Missouri", name: "Francis Preston Blair Jr.", birthYear: 1821, categories: ["political"], president: false, confederate: false, wikiSlug: "Francis_Preston_Blair_Jr.", notes: "Union general; US Senator; congressman." },

  // Montana
  { state: "MT", stateName: "Montana", name: "Jeannette Rankin", birthYear: 1880, categories: ["political","activist"], president: false, confederate: false, wikiSlug: "Jeannette_Rankin", notes: "First woman in US Congress; pacifist; suffragist." },
  { state: "MT", stateName: "Montana", name: "Charles Marion Russell", birthYear: 1864, categories: ["artist"], president: false, confederate: false, wikiSlug: "Charles_Marion_Russell", notes: "“Cowboy artist” of the American West." },

  // Nebraska
  { state: "NE", stateName: "Nebraska", name: "Standing Bear", birthYear: 1829, categories: ["indian","activist"], president: false, confederate: false, wikiSlug: "Standing_Bear", notes: "Ponca chief; won landmark civil rights case Standing Bear v. Crook." },
  { state: "NE", stateName: "Nebraska", name: "Willa Cather", birthYear: 1873, categories: ["artist"], president: false, confederate: false, wikiSlug: "Willa_Cather", notes: "Novelist; Pulitzer Prize winner." },

  // Nevada
  { state: "NV", stateName: "Nevada", name: "Pat McCarran", birthYear: 1876, categories: ["political"], president: false, confederate: false, wikiSlug: "Pat_McCarran", notes: "US Senator." },
  { state: "NV", stateName: "Nevada", name: "Sarah Winnemucca", birthYear: 1844, categories: ["indian","activist"], president: false, confederate: false, wikiSlug: "Sarah_Winnemucca", notes: "Paiute author, lecturer and advocate; wrote Life Among the Piutes." },

  // New Hampshire
  { state: "NH", stateName: "New Hampshire", name: "John Stark", birthYear: 1728, categories: ["political"], president: false, confederate: false, wikiSlug: "John_Stark", notes: "Revolutionary War general (Bennington)." },
  { state: "NH", stateName: "New Hampshire", name: "Daniel Webster", birthYear: 1782, categories: ["political"], president: false, confederate: false, wikiSlug: "Daniel_Webster", notes: "US Senator; Secretary of State." },

  // New Jersey
  { state: "NJ", stateName: "New Jersey", name: "Philip Kearny", birthYear: 1815, categories: ["political"], president: false, confederate: false, wikiSlug: "Philip_Kearny", notes: "Union general killed at Chantilly." },
  { state: "NJ", stateName: "New Jersey", name: "Richard Stockton", birthYear: 1730, categories: ["political"], president: false, confederate: false, wikiSlug: "Richard_Stockton_(Continental_Congressman)", notes: "Declaration of Independence signer." },

  // New Mexico
  { state: "NM", stateName: "New Mexico", name: "Dennis Chávez", birthYear: 1888, categories: ["political"], president: false, confederate: false, wikiSlug: "Dennis_Chávez", notes: "US Senator; first US-born Hispanic senator." },
  { state: "NM", stateName: "New Mexico", name: "Po'pay", birthYear: 1630, categories: ["indian","political"], president: false, confederate: false, wikiSlug: "Popé", notes: "Tewa leader of the 1680 Pueblo Revolt." },

  // New York
  { state: "NY", stateName: "New York", name: "George Clinton", birthYear: 1739, categories: ["political"], president: false, confederate: false, wikiSlug: "George_Clinton_(vice_president)", notes: "Vice President under Jefferson and Madison; first governor of NY." },
  { state: "NY", stateName: "New York", name: "Robert R. Livingston", birthYear: 1746, categories: ["political"], president: false, confederate: false, wikiSlug: "Robert_R._Livingston_(chancellor)", notes: "Drafted Declaration of Independence; negotiated Louisiana Purchase." },

  // North Carolina
  { state: "NC", stateName: "North Carolina", name: "Billy Graham", birthYear: 1918, categories: ["religious"], president: false, confederate: false, wikiSlug: "Billy_Graham", notes: "Evangelical preacher." },
  { state: "NC", stateName: "North Carolina", name: "Zebulon Baird Vance", birthYear: 1830, categories: ["political"], president: false, confederate: true, wikiSlug: "Zebulon_Baird_Vance", notes: "Confederate officer; Civil War-era governor of NC; later US Senator." },

  // North Dakota
  { state: "ND", stateName: "North Dakota", name: "John Burke", birthYear: 1859, categories: ["political"], president: false, confederate: false, wikiSlug: "John_Burke_(North_Dakota_politician)", notes: "Governor of ND; US Treasurer." },
  { state: "ND", stateName: "North Dakota", name: "Sakakawea", birthYear: 1788, categories: ["indian"], president: false, confederate: false, wikiSlug: "Sacagawea", notes: "Lemhi Shoshone interpreter for Lewis and Clark. (ND uses Sakakawea spelling.)" },

  // Ohio
  { state: "OH", stateName: "Ohio", name: "Thomas Edison", birthYear: 1847, categories: ["scientist","business"], president: false, confederate: false, wikiSlug: "Thomas_Edison", notes: "Inventor; founder of General Electric and other companies." },
  { state: "OH", stateName: "Ohio", name: "James A. Garfield", birthYear: 1831, categories: ["political"], president: true, confederate: false, wikiSlug: "James_A._Garfield", notes: "20th US President; Union general." },

  // Oklahoma
  { state: "OK", stateName: "Oklahoma", name: "Will Rogers", birthYear: 1879, categories: ["artist","indian"], president: false, confederate: false, wikiSlug: "Will_Rogers", notes: "Vaudeville/film star; columnist; registered Cherokee citizen." },
  { state: "OK", stateName: "Oklahoma", name: "Sequoyah", birthYear: 1770, categories: ["indian","activist"], president: false, confederate: false, wikiSlug: "Sequoyah", notes: "Cherokee silversmith; created the Cherokee syllabary." },

  // Oregon
  { state: "OR", stateName: "Oregon", name: "Jason Lee", birthYear: 1803, categories: ["religious"], president: false, confederate: false, wikiSlug: "Jason_Lee_(missionary)", notes: "Methodist missionary to the Pacific Northwest." },
  { state: "OR", stateName: "Oregon", name: "John McLoughlin", birthYear: 1784, categories: ["business","political"], president: false, confederate: false, wikiSlug: "John_McLoughlin", notes: "Hudson's Bay Co. chief factor; “Father of Oregon.”" },

  // Pennsylvania
  { state: "PA", stateName: "Pennsylvania", name: "Robert Fulton", birthYear: 1765, categories: ["scientist","business"], president: false, confederate: false, wikiSlug: "Robert_Fulton", notes: "Engineer; commercialized the steamboat." },
  { state: "PA", stateName: "Pennsylvania", name: "Peter Muhlenberg", birthYear: 1746, categories: ["political","religious"], president: false, confederate: false, wikiSlug: "Peter_Muhlenberg", notes: "Revolutionary War general; Lutheran minister; US Senator." },

  // Rhode Island
  { state: "RI", stateName: "Rhode Island", name: "Nathanael Greene", birthYear: 1742, categories: ["political"], president: false, confederate: false, wikiSlug: "Nathanael_Greene", notes: "Revolutionary War general; Washington's chief subordinate." },
  { state: "RI", stateName: "Rhode Island", name: "Roger Williams", birthYear: 1603, categories: ["religious","political"], president: false, confederate: false, wikiSlug: "Roger_Williams", notes: "Theologian; founder of Rhode Island; advocate of religious liberty." },

  // South Carolina
  { state: "SC", stateName: "South Carolina", name: "John C. Calhoun", birthYear: 1782, categories: ["political"], president: false, confederate: false, wikiSlug: "John_C._Calhoun", notes: "Vice President; US Senator; Sec of War; Sec of State (died 1850, pre-CSA)." },
  { state: "SC", stateName: "South Carolina", name: "Wade Hampton III", birthYear: 1818, categories: ["political"], president: false, confederate: true, wikiSlug: "Wade_Hampton_III", notes: "Confederate cavalry general; later governor of SC; US Senator." },

  // South Dakota
  { state: "SD", stateName: "South Dakota", name: "William Henry Harrison Beadle", birthYear: 1838, categories: ["activist","political"], president: false, confederate: false, wikiSlug: "William_Henry_Harrison_Beadle", notes: "Union officer; educator who preserved SD school lands." },
  { state: "SD", stateName: "South Dakota", name: "Joseph Ward", birthYear: 1838, categories: ["religious","activist"], president: false, confederate: false, wikiSlug: "Joseph_Ward_(missionary)", notes: "Congregational minister; founded Yankton College." },

  // Tennessee
  { state: "TN", stateName: "Tennessee", name: "Andrew Jackson", birthYear: 1767, categories: ["political"], president: true, confederate: false, wikiSlug: "Andrew_Jackson", notes: "7th US President; general." },
  { state: "TN", stateName: "Tennessee", name: "John Sevier", birthYear: 1745, categories: ["political"], president: false, confederate: false, wikiSlug: "John_Sevier", notes: "First governor of Tennessee; Revolutionary War officer." },

  // Texas
  { state: "TX", stateName: "Texas", name: "Stephen F. Austin", birthYear: 1793, categories: ["political","business"], president: false, confederate: false, wikiSlug: "Stephen_F._Austin", notes: "“Father of Texas”; empresario who led Anglo colonization." },
  { state: "TX", stateName: "Texas", name: "Sam Houston", birthYear: 1793, categories: ["political"], president: false, confederate: false, wikiSlug: "Sam_Houston", notes: "President of Republic of Texas; TX governor (deposed for opposing CSA)." },

  // Utah
  { state: "UT", stateName: "Utah", name: "Martha Hughes Cannon", birthYear: 1857, categories: ["scientist","political","activist"], mapCategories: ["political","activist"], president: false, confederate: false, wikiSlug: "Martha_Hughes_Cannon", notes: "Physician; first female US state senator; suffragist." },
  { state: "UT", stateName: "Utah", name: "Brigham Young", birthYear: 1801, categories: ["religious","political"], president: false, confederate: false, wikiSlug: "Brigham_Young", notes: "LDS Church president; Utah territorial governor." },

  // Vermont
  { state: "VT", stateName: "Vermont", name: "Ethan Allen", birthYear: 1738, categories: ["political"], president: false, confederate: false, wikiSlug: "Ethan_Allen", notes: "Green Mountain Boys leader; captured Fort Ticonderoga." },
  { state: "VT", stateName: "Vermont", name: "Jacob Collamer", birthYear: 1791, categories: ["political"], president: false, confederate: false, wikiSlug: "Jacob_Collamer", notes: "US Senator; Postmaster General." },

  // Virginia
  { state: "VA", stateName: "Virginia", name: "George Washington", birthYear: 1732, categories: ["political"], president: true, confederate: false, wikiSlug: "George_Washington", notes: "1st US President; Continental Army Commander-in-Chief." },
  { state: "VA", stateName: "Virginia", name: "Barbara Rose Johns", birthYear: 1935, categories: ["activist"], president: false, confederate: false, wikiSlug: "Barbara_Johns", notes: "Led 1951 student walkout that became part of Brown v. Board." },

  // Washington
  { state: "WA", stateName: "Washington", name: "Mother Joseph Pariseau", birthYear: 1823, categories: ["religious"], president: false, confederate: false, wikiSlug: "Mother_Joseph", notes: "Sister of Providence; designed hospitals and schools in Pacific NW." },
  { state: "WA", stateName: "Washington", name: "Marcus Whitman", birthYear: 1802, categories: ["religious","scientist"], president: false, confederate: false, wikiSlug: "Marcus_Whitman", notes: "Medical missionary in Oregon Country." },

  // West Virginia
  { state: "WV", stateName: "West Virginia", name: "John E. Kenna", birthYear: 1848, categories: ["political"], president: false, confederate: false, wikiSlug: "John_E._Kenna", notes: "US Senator." },
  { state: "WV", stateName: "West Virginia", name: "Francis Harrison Pierpont", birthYear: 1814, categories: ["political"], president: false, confederate: false, wikiSlug: "Francis_Harrison_Pierpont", notes: "“Father of West Virginia”; governor of Restored Virginia." },

  // Wisconsin
  { state: "WI", stateName: "Wisconsin", name: "Robert M. La Follette", birthYear: 1855, categories: ["political"], president: false, confederate: false, wikiSlug: "Robert_M._La_Follette", notes: "Progressive governor of WI; US Senator; 1924 presidential candidate." },
  { state: "WI", stateName: "Wisconsin", name: "Jacques Marquette", birthYear: 1637, categories: ["religious"], president: false, confederate: false, wikiSlug: "Jacques_Marquette", notes: "Jesuit missionary and explorer of the Mississippi." },

  // Wyoming
  { state: "WY", stateName: "Wyoming", name: "Esther Hobart Morris", birthYear: 1814, categories: ["activist","political"], president: false, confederate: false, wikiSlug: "Esther_Hobart_Morris", notes: "Suffragist; first female justice of the peace in US." },
  { state: "WY", stateName: "Wyoming", name: "Washakie", birthYear: 1810, categories: ["indian","political"], president: false, confederate: false, wikiSlug: "Washakie", notes: "Eastern Shoshone chief." }
];

// Group statues by state for convenience.
window.STATUES_BY_STATE = window.STATUES.reduce((acc, s) => {
  (acc[s.state] = acc[s.state] || []).push(s);
  return acc;
}, {});

// Notable statues for the info page, in alphabetical-by-state order.
window.NOTABLE = [
  {
    slug: "Helen_Keller",
    state: "AL",
    blurb: "Uniquely in the Collection, Keller is depicted as a child. The bronze captures her at age seven at the water pump, where Anne Sullivan signed 'w-a-t-e-r' into one hand while water ran over the other — the breakthrough, in Keller's own telling, when language first became real to her."
  },
  {
    slug: "Barry_Goldwater",
    state: "AZ",
    blurb: "Five-term Arizona senator, Air Force Reserve major general, and 1964 Republican presidential nominee. Goldwater's libertarian-tinged conservatism — small government, anti-Soviet, suspicious of conformity — reshaped the modern Republican Party."
  },
  {
    slug: "Johnny_Cash",
    state: "AR",
    blurb: "Arkansas replaced its statue of attorney Uriah Milton Rose with Johnny Cash in 2024 — the first musician in the Collection. The bronze depicts Cash in his late-career stage outfit, holding an acoustic guitar."
  },
  {
    slug: "John_Gorrie",
    state: "FL",
    blurb: "A 19th-century Florida physician treating yellow-fever patients in the brutal Apalachicola heat, Gorrie built a mechanical ice machine to cool sickrooms. His 1851 patent is the direct ancestor of every modern refrigerator and air conditioner."
  },
  {
    slug: "Kamehameha_I",
    state: "HI",
    blurb: "The founder and first ruler of the Kingdom of Hawaii. Almost uniquely in the Collection, the statue is finished in bright gilded gold rather than bronze or marble — a duplicate of the original cast displayed in Honolulu."
  },
  {
    slug: "Norman_Borlaug",
    state: "IA",
    blurb: "Plant pathologist and father of the Green Revolution, whose semi-dwarf, disease-resistant wheat varieties are credited with saving an estimated one billion lives from famine. Borlaug holds a stalk of wheat; he is the only Nobel Peace Prize laureate in the Collection."
  },
  {
    slug: "Amelia_Earhart",
    state: "KS",
    blurb: "The first woman to fly solo across the Atlantic, in 1932. Five years later, attempting to circumnavigate the globe, she vanished over the central Pacific — and neither her body nor the wreckage of her Lockheed Electra has ever been found."
  },
  {
    slug: "Ephraim_McDowell",
    state: "KY",
    blurb: "In 1809 McDowell performed the first successful elective abdominal surgery — removing a 22-pound ovarian tumor from a conscious patient (anesthesia was decades away) on his kitchen table. The patient lived another 31 years."
  },
  {
    slug: "Brigham_Young",
    state: "UT",
    blurb: "Second president of the Church of Jesus Christ of Latter-day Saints. Young led the 1847 Mormon migration to Utah, founded Salt Lake City, and served as the first governor of Utah Territory."
  }
];
